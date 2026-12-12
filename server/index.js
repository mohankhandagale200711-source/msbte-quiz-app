import "dotenv/config";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Anthropic from "@anthropic-ai/sdk";
import { QUESTION_BANK } from "./data/questionBank.js";
import { UNIT_NOTES } from "./data/unitNotes.js";
import {
  syncSubjects,
  getSubjects,
  getSubjectById,
  findUserByEmail,
  createUser,
  saveAttempt,
  getUserStats,
} from "./store.js";

const app = express();
app.set("trust proxy", 1);
app.use(cors({ origin: process.env.CLIENT_ORIGIN || true }));
app.use(express.json({ limit: "100kb" }));

const JWT_SECRET = process.env.JWT_SECRET || "dev-msbte-quiz-secret-change-in-prod";
const hasClaudeKey = Boolean(
  process.env.ANTHROPIC_API_KEY &&
  !process.env.ANTHROPIC_API_KEY.startsWith("sk-ant-...") &&
  process.env.ANTHROPIC_API_KEY.length > 20
);
const claude = hasClaudeKey ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY }) : null;

const sign = (u) => jwt.sign({ id: u._id }, JWT_SECRET, { expiresIn: "30d" });
const wrap = (fn) => (req, res) =>
  fn(req, res).catch((e) => {
    console.error(e);
    res.status(500).json({ error: "Server error" });
  });

function auth(req, _res, next) {
  const token = (req.headers.authorization || "").replace("Bearer ", "");
  if (token) {
    try {
      req.uid = jwt.verify(token, JWT_SECRET).id;
      return next();
    } catch {}
  }
  const guestId = req.get("X-Guest-Id") || "";
  req.uid = /^[0-9a-zA-Z_-]{6,64}$/.test(guestId) ? `guest_${guestId}` : "student";
  next();
}

// ---- auth ----
app.post("/api/auth/register", wrap(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || (password || "").length < 6) {
    return res.status(400).json({ error: "Name, email and 6+ char password required" });
  }
  if (findUserByEmail(email)) {
    return res.status(409).json({ error: "Email already registered" });
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const u = createUser({ name, email, passwordHash });
  res.json({ token: sign(u), name: u.name });
}));

app.post("/api/auth/login", wrap(async (req, res) => {
  const u = findUserByEmail(req.body.email);
  if (!u || !(await bcrypt.compare(req.body.password || "", u.password))) {
    return res.status(401).json({ error: "Wrong email or password" });
  }
  res.json({ token: sign(u), name: u.name });
}));

app.post("/api/auth/guest", wrap(async (_req, res) => {
  const guestEmail = "student@msbte.local";
  let u = findUserByEmail(guestEmail);
  if (!u) {
    const passwordHash = await bcrypt.hash("msbte-guest-pass", 10);
    u = createUser({ name: "Student", email: guestEmail, passwordHash });
  }
  res.json({ token: sign(u), name: u.name });
}));

// ---- subjects & notes ----
app.get("/api/subjects", auth, wrap(async (_req, res) => {
  const subjects = getSubjects().map((s) => ({
    ...s,
    notes: UNIT_NOTES[s.code] || [],
  }));
  res.json(subjects);
}));

app.get("/api/notes/:code", auth, wrap(async (req, res) => {
  res.json(UNIT_NOTES[req.params.code] || []);
}));

// ---- quiz generation ----
const genLimit = rateLimit({ windowMs: 60_000, max: 20, keyGenerator: (r) => r.uid });

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatQuestion(q, idPrefix = "q") {
  const ord = shuffle([0, 1, 2, 3]);
  return {
    id: `${idPrefix}_${crypto.randomUUID().slice(0, 8)}`,
    unit: q.unit,
    level: q.level || "Mixed",
    q: q.q,
    o: ord.map((k) => q.o[k]),
    a: ord.indexOf(q.a),
    e: q.e || "",
  };
}

async function generateWithClaude(subj, chosen, count, level) {
  if (!claude) return null;
  try {
    const prompt = `You are an MSBTE diploma exam setter. Subject: ${subj.name} (course ${subj.code}).
Write exactly ${count} NEW multiple-choice questions spread across these units:
${chosen.map((i) => `${i}. ${subj.units[i].name}: ${subj.units[i].topics}`).join("\n")}
Difficulty: ${level}. Match the MSBTE online MCQ exam style (recall, understanding, application). Exactly 4 options, one correct, factually accurate, unambiguous.
Return ONLY a JSON array, no markdown: [{"unit":<unit index integer>,"q":"...","o":["..","..","..",".."],"a":<0-3>,"e":"1-2 sentence explanation"}]`;

    const msg = await claude.messages.create({
      model: process.env.CLAUDE_MODEL || "claude-sonnet-4-20250514",
      max_tokens: 4000,
      messages: [{ role: "user", content: prompt }],
    });

    const text = msg.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("")
      .replace(/```json|```/g, "")
      .trim();
    const arr = JSON.parse(text);
    const valid = arr.filter(
      (x) => x?.q && Array.isArray(x.o) && x.o.length === 4 && x.a >= 0 && x.a < 4
    );
    if (!valid.length) return null;
    return valid.slice(0, count).map((x) =>
      formatQuestion({
        unit: chosen.includes(+x.unit) ? +x.unit : chosen[0],
        level,
        q: x.q,
        o: x.o,
        a: +x.a,
        e: x.e || "",
      }, "ai")
    );
  } catch (err) {
    console.warn("Claude generation failed, falling back to built-in bank:", err.message);
    return null;
  }
}

function pickFromBank(subjCode, chosen, count, level) {
  const pool = (QUESTION_BANK[subjCode] || []).filter((q) => chosen.includes(q.unit));
  if (!pool.length) return [];

  const exactLevel = level === "Mixed" ? pool : pool.filter((q) => q.level === level);
  const otherLevel = level === "Mixed" ? [] : pool.filter((q) => q.level !== level);

  const selected = [...shuffle(exactLevel), ...shuffle(otherLevel)].slice(0, count);
  return selected.map((q) => formatQuestion(q, "bank"));
}

app.post("/api/quiz/generate", auth, genLimit, wrap(async (req, res) => {
  const { subjectId, units = [], count = 10, level = "Mixed" } = req.body;
  const subj = getSubjectById(subjectId);
  if (!subj || !units.length) {
    return res.status(400).json({ error: "Pick a subject and at least one unit" });
  }
  const n = Math.min(Math.max(+count || 10, 5), 70);
  const chosen = units.filter((i) => subj.units[i]);
  if (!chosen.length) {
    return res.status(400).json({ error: "Select at least one valid unit" });
  }

  let questions = await generateWithClaude(subj, chosen, n, level);
  if (!questions) {
    questions = pickFromBank(subj.code, chosen, n, level);
  }
  if (!questions.length) {
    return res.status(404).json({ error: "No questions available for the selected units yet" });
  }
  res.json(questions);
}));

// ---- attempts and stats ----
app.post("/api/attempts", auth, wrap(async (req, res) => {
  const { subjectId, mode = "practice", answers = [], durationSec = null } = req.body;
  const score = answers.filter((a) => a.correct).length;
  saveAttempt({
    userId: req.uid,
    subjectId,
    mode,
    answers,
    score,
    total: answers.length,
    durationSec,
  });
  res.json({ ok: true });
}));

app.get("/api/stats", auth, wrap(async (req, res) => {
  res.json(getUserStats(req.uid));
}));

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDist = path.resolve(__dirname, "../client/dist");
if (!process.env.VERCEL && fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api")) return next();
    res.sendFile(path.join(clientDist, "index.html"));
  });
}

syncSubjects();
const port = process.env.PORT || 5000;
if (!process.env.VERCEL) {
  app.listen(port, () => console.log(`Quiz API running on http://localhost:${port}`));
}

export default app;
