import fs from "fs";
import os from "os";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";
import subjectsData from "./data/subjects.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = process.env.VERCEL
  ? path.join(os.tmpdir(), "msbte-quiz-db.json")
  : path.join(__dirname, "data", "db.json");

const defaultDb = () => ({
  users: [],
  subjects: [],
  attempts: [],
});

function loadDb() {
  try {
    if (fs.existsSync(DB_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(DB_PATH, "utf8"));
      return {
        users: Array.isArray(parsed.users) ? parsed.users : [],
        subjects: Array.isArray(parsed.subjects) ? parsed.subjects : [],
        attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
      };
    }
  } catch (err) {
    console.error("Failed to read db.json, reinitializing:", err.message);
  }
  return defaultDb();
}

function saveDb(db) {
  try {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf8");
  } catch (err) {
    console.warn("Could not persist db.json:", err.message);
  }
}

export function syncSubjects() {
  const db = loadDb();
  const existingByCode = new Map(db.subjects.map((s) => [s.code, s]));
  db.subjects = subjectsData.map((s) => {
    const prev = existingByCode.get(s.code);
    return {
      _id: prev?._id || `subj_${s.code}`,
      code: s.code,
      name: s.name,
      units: s.units,
    };
  });
  saveDb(db);
  return db.subjects;
}

export function getSubjects() {
  const db = loadDb();
  if (!db.subjects.length) return syncSubjects();
  return db.subjects;
}

export function getSubjectById(id) {
  return getSubjects().find((s) => s._id === id) || null;
}

export function findUserByEmail(email) {
  const normalized = (email || "").trim().toLowerCase();
  return loadDb().users.find((u) => u.email === normalized) || null;
}

export function findUserById(id) {
  return loadDb().users.find((u) => u._id === id) || null;
}

export function createUser({ name, email, passwordHash }) {
  const db = loadDb();
  const user = {
    _id: crypto.randomUUID(),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password: passwordHash,
    createdAt: new Date().toISOString(),
  };
  db.users.push(user);
  saveDb(db);
  return user;
}

export function saveAttempt({ userId, subjectId, mode, answers, score, total, durationSec }) {
  const db = loadDb();
  const attempt = {
    _id: crypto.randomUUID(),
    user: userId,
    subject: subjectId,
    mode: mode || "practice",
    answers,
    score,
    total,
    durationSec: durationSec ?? null,
    createdAt: new Date().toISOString(),
  };
  db.attempts.push(attempt);
  saveDb(db);
  return attempt;
}

export function getUserStats(userId) {
  const db = loadDb();
  const userAttempts = db.attempts.filter((a) => a.user === userId);
  const buckets = new Map();

  for (const attempt of userAttempts) {
    for (const ans of attempt.answers || []) {
      const key = `${attempt.subject}::${ans.unit}`;
      const cur = buckets.get(key) || { subject: attempt.subject, unit: ans.unit, correct: 0, total: 0 };
      cur.total += 1;
      if (ans.correct) cur.correct += 1;
      buckets.set(key, cur);
    }
  }

  const recentAttempts = userAttempts
    .slice(-10)
    .reverse()
    .map((a) => ({
      id: a._id,
      subject: a.subject,
      mode: a.mode || "practice",
      score: a.score,
      total: a.total,
      durationSec: a.durationSec,
      createdAt: a.createdAt,
    }));

  return {
    unitStats: Array.from(buckets.values()),
    recentAttempts,
  };
}
