import { useEffect, useState } from "react";
import { api } from "./api.js";

const LETTERS = "ABCD";
const LOCAL_ATTEMPTS_KEY = "msbte_quiz_attempts_v1";
const SEEN_QS_KEY = "msbte_seen_qs_v1";

function loadSeenQuestions() {
  try {
    const raw = JSON.parse(localStorage.getItem(SEEN_QS_KEY) || "[]");
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function rememberQuestions(qs) {
  try {
    const merged = [...loadSeenQuestions(), ...qs.map((q) => q.q)];
    localStorage.setItem(SEEN_QS_KEY, JSON.stringify(merged.slice(-40)));
  } catch {}
}

function formatTime(sec) {
  const s = Math.max(0, sec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  if (h > 0) {
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

function loadLocalAttempts() {
  try {
    const raw = JSON.parse(localStorage.getItem(LOCAL_ATTEMPTS_KEY) || "[]");
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveLocalAttempt(entry) {
  try {
    const list = loadLocalAttempts();
    list.push(entry);
    localStorage.setItem(LOCAL_ATTEMPTS_KEY, JSON.stringify(list.slice(-100)));
  } catch {}
}

function computeLocalStats() {
  const attempts = loadLocalAttempts();
  const buckets = new Map();
  for (const attempt of attempts) {
    for (const ans of attempt.answers || []) {
      const key = `${attempt.subject}::${ans.unit}`;
      const cur = buckets.get(key) || { subject: attempt.subject, unit: ans.unit, correct: 0, total: 0 };
      cur.total += 1;
      if (ans.correct) cur.correct += 1;
      buckets.set(key, cur);
    }
  }
  return {
    unitStats: Array.from(buckets.values()),
    recentAttempts: attempts
      .slice(-10)
      .reverse()
      .map((a) => ({
        id: a.id,
        subject: a.subject,
        mode: a.mode,
        score: a.score,
        total: a.total,
        durationSec: a.durationSec,
        createdAt: a.createdAt,
      })),
  };
}

export default function App() {
  const [view, setView] = useState("home");
  const [subjects, setSubjects] = useState([]);
  const [loadErr, setLoadErr] = useState("");
  const [stats, setStats] = useState({ unitStats: [], recentAttempts: [] });
  const [cfg, setCfg] = useState({
    subject: null,
    units: [],
    count: 20,
    level: "Mixed",
    mode: "exam", // "exam" (CBT Mock Test) | "practice"
  });
  const [quiz, setQuiz] = useState({
    qs: [],
    i: 0,
    picked: null,
    answers: {},
    visited: { 0: true },
    flagged: {},
    log: [],
    startedAt: 0,
    timeLeft: 0,
    showPalette: false,
    confirmSubmit: false,
  });
  const [lastDuration, setLastDuration] = useState(0);
  const [notesCtx, setNotesCtx] = useState({ subject: null, unitIdx: 0, query: "" });
  const [reviewFilter, setReviewFilter] = useState("all"); // "all" | "wrong" | "correct"
  const [showReview, setShowReview] = useState(true);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [installPrompt, setInstallPrompt] = useState(null);
  const [aiStatus, setAiStatus] = useState({ serverAiEnabled: false, provider: null });
  const [userAiKey, setUserAiKey] = useState(localStorage.getItem("gemini_api_key") || "");
  const [aiModal, setAiModal] = useState(false);
  const [aiKeyInput, setAiKeyInput] = useState(localStorage.getItem("gemini_api_key") || "");

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const load = () => {
    setLoadErr("");
    const local = computeLocalStats();
    if (local.recentAttempts.length) setStats(local);
    api("/subjects")
      .then(setSubjects)
      .catch((e) => setLoadErr(e.message || "Could not load subjects"));
    api("/ai-status")
      .then(setAiStatus)
      .catch(() => {});
    api("/stats")
      .then((d) => {
        const srv = d?.unitStats ? d : { unitStats: Array.isArray(d) ? d : [], recentAttempts: [] };
        if (srv.recentAttempts.length >= local.recentAttempts.length && srv.recentAttempts.length > 0) {
          setStats(srv);
        } else {
          setStats(local);
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  // Countdown timer for CBT Mock Test Mode
  useEffect(() => {
    if (view !== "quiz" || cfg.mode !== "exam") return;
    const id = setInterval(() => {
      setQuiz((prev) => {
        if (prev.timeLeft <= 1) {
          clearInterval(id);
          return { ...prev, timeLeft: 0 };
        }
        return { ...prev, timeLeft: prev.timeLeft - 1 };
      });
    }, 1000);
    return () => clearInterval(id);
  }, [view, cfg.mode]);

  // Auto-submit on timeout
  useEffect(() => {
    if (view === "quiz" && cfg.mode === "exam" && quiz.qs.length > 0 && quiz.timeLeft === 0) {
      finishExam();
    }
  }, [quiz.timeLeft, view, cfg.mode]);

  const acc = (s, u) => {
    const r = stats.unitStats.find((x) => x.subject === s && x.unit === u);
    return r ? Math.round((100 * r.correct) / r.total) : null;
  };

  const subjectAcc = (sId) => {
    const rows = stats.unitStats.filter((x) => x.subject === sId);
    if (!rows.length) return null;
    const total = rows.reduce((a, b) => a + b.total, 0);
    const correct = rows.reduce((a, b) => a + b.correct, 0);
    return { pct: Math.round((100 * correct) / total), total };
  };

  const pick = (s) => {
    setCfg({ ...cfg, subject: s, units: s.units.map((_, i) => i) });
    setErr("");
    setView("setup");
  };

  const toggleUnit = (i) => {
    setCfg({
      ...cfg,
      units: cfg.units.includes(i) ? cfg.units.filter((x) => x !== i) : [...cfg.units, i],
    });
  };

  async function generate(overrideCfg) {
    const active = overrideCfg || cfg;
    setBusy(true);
    setErr("");
    try {
      const qs = await api("/quiz/generate", {
        subjectId: active.subject._id,
        units: active.units,
        count: active.count,
        level: active.level,
        avoid: loadSeenQuestions(),
      });
      rememberQuestions(qs);
      setQuiz({
        qs,
        i: 0,
        picked: null,
        answers: {},
        visited: { 0: true },
        flagged: {},
        log: [],
        startedAt: Date.now(),
        timeLeft: qs.length >= 50 ? 3600 : qs.length * 60,
        showPalette: false,
        confirmSubmit: false,
      });
      setReviewFilter("all");
      setShowReview(true);
      setView("quiz");
    } catch (e) {
      setErr(e.message);
    }
    setBusy(false);
  }

  async function recordAttempt(mode, answers, durationSec) {
    const score = answers.filter((a) => a.correct).length;
    saveLocalAttempt({
      id: `loc_${Date.now()}`,
      subject: cfg.subject._id,
      mode,
      score,
      total: answers.length,
      durationSec,
      answers,
      createdAt: new Date().toISOString(),
    });
    await api("/attempts", {
      subjectId: cfg.subject._id,
      mode,
      answers,
      durationSec,
    }).catch(() => {});
    load();
    setView("result");
  }

  // Practice mode handlers
  function answerPractice(j) {
    const q = quiz.qs[quiz.i];
    setQuiz({
      ...quiz,
      picked: j,
      log: [...quiz.log, { question: q.id, unit: q.unit, picked: j, correct: j === q.a }],
    });
  }

  async function nextPractice() {
    if (quiz.i + 1 < quiz.qs.length) {
      return setQuiz({ ...quiz, i: quiz.i + 1, picked: null });
    }
    const dur = Math.max(1, Math.round((Date.now() - quiz.startedAt) / 1000));
    setLastDuration(dur);
    await recordAttempt("practice", quiz.log, dur);
  }

  // CBT Exam mode handlers
  function goToQuestion(idx) {
    setQuiz((prev) => ({
      ...prev,
      i: idx,
      visited: { ...prev.visited, [idx]: true },
    }));
  }

  function selectExamOption(j) {
    setQuiz((prev) => ({
      ...prev,
      answers: { ...prev.answers, [prev.i]: j },
    }));
  }

  function clearResponse() {
    setQuiz((prev) => {
      const nextAns = { ...prev.answers };
      delete nextAns[prev.i];
      return { ...prev, answers: nextAns };
    });
  }

  function saveAndNext() {
    const nextIdx = quiz.i + 1 < quiz.qs.length ? quiz.i + 1 : 0;
    goToQuestion(nextIdx);
  }

  function markForReviewAndNext() {
    const nextIdx = quiz.i + 1 < quiz.qs.length ? quiz.i + 1 : 0;
    setQuiz((prev) => ({
      ...prev,
      flagged: { ...prev.flagged, [prev.i]: true },
      i: nextIdx,
      visited: { ...prev.visited, [nextIdx]: true },
    }));
  }

  async function finishExam() {
    const dur = Math.max(1, Math.round((Date.now() - quiz.startedAt) / 1000));
    const finalLog = quiz.qs.map((q, idx) => {
      const picked = quiz.answers[idx] ?? -1;
      return { question: q.id, unit: q.unit, picked, correct: picked === q.a };
    });
    setQuiz((prev) => ({ ...prev, log: finalLog, confirmSubmit: false }));
    setLastDuration(dur);
    await recordAttempt("exam", finalLog, dur);
  }

  async function installPwa() {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  }

  // ---- HOME ----
  if (view === "home") {
    const aiActive = aiStatus.serverAiEnabled || Boolean(userAiKey.trim());
    return (
      <main>
        <div className="topbar">
          <div className="brand">
            <div className="logo">CBT</div>
            <div>
              <h1 style={{ margin: 0, fontSize: 20 }}>MSBTE CBT Mock Test</h1>
              <small>Online Exam Practice & Study Portal</small>
            </div>
          </div>
          <button
            className={`chip ${aiActive ? "on" : ""}`}
            onClick={() => {
              setAiKeyInput(userAiKey);
              setAiModal(true);
            }}
          >
            {aiActive ? "✨ Unlimited AI On" : "✨ Enable Unlimited AI"}
          </button>
        </div>

        {aiModal && (
          <div className="modal-backdrop">
            <div className="modal-card">
              <h1 style={{ marginTop: 0, fontSize: 20 }}>Unlimited AI Questions</h1>
              <p className="sub" style={{ marginTop: 4 }}>
                {aiStatus.serverAiEnabled
                  ? `Server AI (${aiStatus.provider}) is active! Every test generates brand-new questions.`
                  : "Get a free Gemini API key from Google AI Studio (aistudio.google.com/apikey) to unlock brand-new unlimited MCQs every time."}
              </p>
              {!aiStatus.serverAiEnabled && (
                <>
                  <input
                    className="search-box"
                    type="password"
                    placeholder="Paste your free Gemini API key (AIza...)"
                    value={aiKeyInput}
                    onChange={(e) => setAiKeyInput(e.target.value)}
                  />
                  <small>Saved locally in your browser only. Clear & save to go back to the 50-question built-in bank.</small>
                </>
              )}
              <div className="row" style={{ marginTop: 14 }}>
                <button style={{ flex: 1 }} onClick={() => setAiModal(false)}>
                  Close
                </button>
                {!aiStatus.serverAiEnabled && (
                  <button
                    className="on"
                    style={{ flex: 1 }}
                    onClick={() => {
                      const clean = aiKeyInput.trim();
                      if (clean) localStorage.setItem("gemini_api_key", clean);
                      else localStorage.removeItem("gemini_api_key");
                      setUserAiKey(clean);
                      setAiModal(false);
                    }}
                  >
                    Save Key
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {installPrompt && (
          <div className="install-banner">
            <div>
              <b>Install as Mobile App</b>
              <small>Add to your home screen for full-screen study.</small>
            </div>
            <button className="on chip" onClick={installPwa}>
              Install
            </button>
          </div>
        )}

        <h2>Available Subjects (K-Scheme)</h2>
        {err && <p className="msg">{err}</p>}
        {busy && <div className="card"><small>{aiActive ? "✨ Generating brand-new AI questions…" : "Loading questions…"}</small></div>}
        {loadErr && (
          <div className="card">
            <p className="msg" style={{ marginTop: 0 }}>{loadErr}</p>
            <button className="go small" onClick={load}>Retry</button>
          </div>
        )}
        {subjects.map((s) => {
          const sa = subjectAcc(s._id);
          return (
            <div className="card" key={s._id}>
              <div className="between">
                <div>
                  <span className="pill" style={{ marginBottom: 6 }}>Course {s.code}</span>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>{s.name}</div>
                  <div className="tag">{s.units.length} Units • {aiActive ? "Unlimited AI Questions" : "50 Exam MCQs Ready"}</div>
                </div>
                {sa && <span className="pill ok">{sa.pct}% avg</span>}
              </div>
              {sa && (
                <div className="bar" style={{ marginTop: 10, marginBottom: 4 }}>
                  <i style={{ width: sa.pct + "%" }} />
                </div>
              )}
              <div className="row" style={{ marginTop: 12 }}>
                <button
                  className="on"
                  style={{ flex: 1 }}
                  disabled={busy}
                  onClick={() => {
                    const nextCfg = {
                      subject: s,
                      units: s.units.map((_, i) => i),
                      count: 50,
                      level: "Mixed",
                      mode: "exam",
                    };
                    setCfg(nextCfg);
                    generate(nextCfg);
                  }}
                >
                  Full Mock Test (50 Qs)
                </button>
                <button style={{ flex: 1 }} onClick={() => pick(s)}>
                  Custom / Practice
                </button>
                <button
                  style={{ flex: 1 }}
                  onClick={() => {
                    setNotesCtx({ subject: s, unitIdx: 0, query: "" });
                    setView("notes");
                  }}
                >
                  Unit Notes
                </button>
              </div>
            </div>
          );
        })}

        {stats.recentAttempts.length > 0 && (
          <>
            <h2>Recent Mock & Practice History</h2>
            <div className="card">
              {stats.recentAttempts.slice(0, 6).map((a) => {
                const subj = subjects.find((s) => s._id === a.subject);
                const pct = a.total ? Math.round((100 * a.score) / a.total) : 0;
                return (
                  <div className="review-item between" key={a.id}>
                    <div>
                      <b>{subj?.name || "Quiz"}</b>
                      <small>
                        {a.mode === "exam" ? "CBT Mock Test" : "Instant Practice"}
                        {a.durationSec ? ` • ${formatTime(a.durationSec)}` : ""}
                      </small>
                    </div>
                    <span className={`pill ${pct >= 70 ? "ok" : pct >= 40 ? "warn" : "bad"}`}>
                      {a.score}/{a.total} ({pct}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </main>
    );
  }

  // ---- UNIT NOTES ----
  if (view === "notes" && notesCtx.subject) {
    const subj = notesCtx.subject;
    const notesList = subj.notes || [];
    const activeNote = notesList[notesCtx.unitIdx];
    const qLower = notesCtx.query.trim().toLowerCase();
    const filteredSections = (activeNote?.sections || [])
      .map((sec) => {
        if (!qLower) return sec;
        const headingMatch = sec.heading.toLowerCase().includes(qLower);
        const pts = headingMatch
          ? sec.points
          : sec.points.filter((p) => p.toLowerCase().includes(qLower));
        return pts.length ? { ...sec, points: pts } : null;
      })
      .filter(Boolean);

    return (
      <main>
        <button className="link" onClick={() => setView("home")}>
          ← Back to Subjects
        </button>
        <h1>{subj.name} — Notes</h1>
        <p className="sub" style={{ marginTop: 0 }}>
          Course {subj.code} • Official K-Scheme Unit Notes
        </p>

        <div className="row" style={{ marginTop: 10 }}>
          {subj.units.map((u, idx) => (
            <button
              key={idx}
              className={`chip ${notesCtx.unitIdx === idx ? "on" : ""}`}
              onClick={() => setNotesCtx({ ...notesCtx, unitIdx: idx })}
            >
              Unit {idx + 1}
            </button>
          ))}
        </div>

        <input
          className="search-box"
          type="search"
          placeholder="Search keyword in this unit (e.g., Transformers, Kaizen, DPDP)…"
          value={notesCtx.query}
          onChange={(e) => setNotesCtx({ ...notesCtx, query: e.target.value })}
        />

        {activeNote ? (
          <>
            <div className="card">
              <div className="between" style={{ flexWrap: "wrap", gap: 6 }}>
                <b>{activeNote.title}</b>
                <span className="pill">{activeNote.marks} Marks</span>
              </div>
              <small style={{ marginTop: 4 }}>
                MSBTE Weightage: {activeNote.levelSplit} • {activeNote.hours} Learning Hours
              </small>
            </div>

            {filteredSections.length === 0 ? (
              <div className="card">
                <p className="sub" style={{ margin: 0 }}>No topics match "{notesCtx.query}".</p>
              </div>
            ) : (
              filteredSections.map((sec, idx) => (
                <div className="card" key={idx}>
                  <b>{sec.heading}</b>
                  <ul className="notes-list">
                    {sec.points.map((pt, pi) => (
                      <li key={pi}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))
            )}

            <div className="row" style={{ marginTop: 14 }}>
              <button
                className="on"
                style={{ flex: 1 }}
                disabled={busy}
                onClick={() => {
                  const nextCfg = {
                    subject: subj,
                    units: [notesCtx.unitIdx],
                    count: 10,
                    level: "Mixed",
                    mode: "practice",
                  };
                  setCfg(nextCfg);
                  generate(nextCfg);
                }}
              >
                Practice Unit {notesCtx.unitIdx + 1} (10 Qs)
              </button>
              <button
                style={{ flex: 1 }}
                disabled={busy}
                onClick={() => {
                  const nextCfg = {
                    subject: subj,
                    units: [notesCtx.unitIdx],
                    count: 10,
                    level: "Mixed",
                    mode: "exam",
                  };
                  setCfg(nextCfg);
                  generate(nextCfg);
                }}
              >
                CBT Test Unit {notesCtx.unitIdx + 1}
              </button>
            </div>
          </>
        ) : (
          <div className="card">
            <p className="sub" style={{ margin: 0 }}>
              Notes are not available for this unit yet.
            </p>
          </div>
        )}
      </main>
    );
  }

  // ---- SETUP ----
  if (view === "setup") {
    const allSelected = cfg.units.length === cfg.subject.units.length;
    return (
      <main>
        <button className="link" onClick={() => setView("home")}>
          ← Back to Subjects
        </button>
        <h1>{cfg.subject.name}</h1>
        <p className="sub" style={{ marginTop: 0 }}>
          Course Code: {cfg.subject.code}
        </p>

        <h2>Test Mode</h2>
        <div className="mode-grid">
          <button
            className={`mode-card ${cfg.mode === "exam" ? "on" : ""}`}
            onClick={() => setCfg({ ...cfg, mode: "exam" })}
          >
            <b>CBT Mock Test</b>
            <small>MSBTE exam layout, countdown timer, Save & Next, Question Palette.</small>
          </button>
          <button
            className={`mode-card ${cfg.mode === "practice" ? "on" : ""}`}
            onClick={() => setCfg({ ...cfg, mode: "practice" })}
          >
            <b>Instant Practice</b>
            <small>Immediate right/wrong feedback & explanation after each question.</small>
          </button>
        </div>

        <div className="between" style={{ marginTop: 18 }}>
          <h2 style={{ margin: 0 }}>Select Units</h2>
          <button
            className="link"
            onClick={() =>
              setCfg({
                ...cfg,
                units: allSelected ? [] : cfg.subject.units.map((_, i) => i),
              })
            }
          >
            {allSelected ? "Clear all" : "Select all"}
          </button>
        </div>

        <div className="card">
          {cfg.subject.units.map((u, i) => {
            const uAcc = acc(cfg.subject._id, i);
            return (
              <label className="unit" key={i}>
                <input
                  type="checkbox"
                  checked={cfg.units.includes(i)}
                  onChange={() => toggleUnit(i)}
                />
                <span style={{ flex: 1 }}>
                  <b>
                    Unit {i + 1}: {u.name}
                  </b>
                  {uAcc !== null && <small>Accuracy: {uAcc}%</small>}
                </span>
              </label>
            );
          })}
        </div>

        <h2>Number of Questions</h2>
        <div className="row">
          {[10, 20, 30, 50].map((n) => (
            <button
              key={n}
              className={cfg.count === n ? "on" : ""}
              onClick={() => setCfg({ ...cfg, count: n })}
            >
              {n === 50 ? "50 Qs (Full Mock)" : `${n} Qs`}
            </button>
          ))}
        </div>

        <h2>Difficulty</h2>
        <div className="row">
          {["Easy", "Mixed", "Exam-style (hard)"].map((l) => (
            <button
              key={l}
              className={cfg.level === l ? "on" : ""}
              onClick={() => setCfg({ ...cfg, level: l })}
            >
              {l}
            </button>
          ))}
        </div>

        {err && <p className="msg">{err}</p>}
        <button className="go" disabled={busy || !cfg.units.length} onClick={() => generate()}>
          {busy
            ? "Loading Questions…"
            : cfg.mode === "exam"
            ? `Start CBT Mock Test (${cfg.count >= 50 ? "60" : cfg.count} min)`
            : "Start Practice Session"}
        </button>
      </main>
    );
  }

  // ---- QUIZ (PRACTICE & CBT EXAM) ----
  if (view === "quiz") {
    const q = quiz.qs[quiz.i];

    if (cfg.mode === "practice") {
      const done = quiz.picked !== null;
      return (
        <main>
          <div className="meta">
            <button className="link" onClick={() => setView("setup")}>
              ✕ Quit
            </button>
            <span>
              Question {quiz.i + 1} of {quiz.qs.length}
            </span>
            <span className="pill ok">
              Score {quiz.log.filter((l) => l.correct).length}
            </span>
          </div>
          <div className="bar">
            <i style={{ width: `${(100 * (quiz.i + (done ? 1 : 0))) / quiz.qs.length}%` }} />
          </div>

          <div className="card">
            <div className="between">
              <span className="tag">
                Unit {q.unit + 1}: {cfg.subject.units[q.unit]?.name}
              </span>
              <span className="pill">{q.id?.startsWith("ai_") ? "✨ AI" : q.level || "Bank"}</span>
            </div>
            <p className="q">{q.q}</p>
            {q.o.map((o, j) => {
              let cls = "opt";
              if (done) {
                if (j === q.a) cls += " ok";
                else if (j === quiz.picked) cls += " bad";
              }
              return (
                <button key={j} disabled={done} onClick={() => answerPractice(j)} className={cls}>
                  <span className="badge">{LETTERS[j]}</span>
                  <span>{o}</span>
                </button>
              );
            })}
            {done && (
              <div className="exp">
                <b>{quiz.picked === q.a ? "Correct! " : "Not quite. "}</b>
                {q.e}
              </div>
            )}
          </div>

          {done && (
            <button className="go" onClick={nextPractice}>
              {quiz.i + 1 < quiz.qs.length ? "Next Question →" : "View Result"}
            </button>
          )}
        </main>
      );
    }

    // AUTHENTIC MSBTE CBT MOCK TEST INTERFACE
    const picked = quiz.answers[quiz.i];
    const answeredCount = Object.keys(quiz.answers).length;
    const markedCount = Object.values(quiz.flagged).filter(Boolean).length;
    const visitedCount = Object.keys(quiz.visited).length;
    const notVisitedCount = Math.max(0, quiz.qs.length - visitedCount);
    const notAnsweredCount = quiz.qs.reduce(
      (accCnt, _, idx) => (quiz.visited[idx] && quiz.answers[idx] === undefined ? accCnt + 1 : accCnt),
      0
    );

    const palettePanel = (
      <div className="card" style={{ marginTop: 0 }}>
        <div className="between">
          <b>Question Palette</b>
          <small>
            {answeredCount}/{quiz.qs.length} Answered
          </small>
        </div>

        <div className="legend">
          <div className="legend-item">
            <span className="dot ans" /> Answered ({answeredCount})
          </div>
          <div className="legend-item">
            <span className="dot skip" /> Not Answered ({notAnsweredCount})
          </div>
          <div className="legend-item">
            <span className="dot flag" /> Marked ({markedCount})
          </div>
          <div className="legend-item">
            <span className="dot nv" /> Not Visited ({notVisitedCount})
          </div>
        </div>

        <div className="palette">
          {quiz.qs.map((_, idx) => {
            const isAns = quiz.answers[idx] !== undefined;
            const isFlag = quiz.flagged[idx];
            const isVis = quiz.visited[idx];
            const isCur = quiz.i === idx;
            let stateCls = "";
            if (isFlag) stateCls = "flag";
            else if (isAns) stateCls = "ans";
            else if (isVis) stateCls = "skip";
            return (
              <button
                key={idx}
                className={`pbtn ${stateCls} ${isCur ? "cur" : ""}`}
                onClick={() => goToQuestion(idx)}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        <button className="go btn-ok" onClick={() => setQuiz({ ...quiz, confirmSubmit: true })}>
          Submit Test
        </button>
      </div>
    );

    return (
      <main className="cbt-shell">
        <div className="cbt-header">
          <div>
            <b>
              {cfg.subject.code} — {cfg.subject.name}
            </b>
            <small>
              Total Questions: {quiz.qs.length} • Max Marks: {quiz.qs.length} • {quiz.qs[0]?.id?.startsWith("ai_") ? "✨ AI Generated" : "Built-in Bank"}
            </small>
          </div>
          <div className="row" style={{ alignItems: "center" }}>
            <span className={`timer ${quiz.timeLeft <= 120 ? "low" : ""}`}>
              ⏱ {formatTime(quiz.timeLeft)}
            </span>
            <button
              className="chip mobile-only"
              onClick={() => setQuiz({ ...quiz, showPalette: !quiz.showPalette })}
            >
              {quiz.showPalette ? "Hide Palette" : `Palette (${answeredCount}/${quiz.qs.length})`}
            </button>
          </div>
        </div>

        {quiz.showPalette && <div className="mobile-only">{palettePanel}</div>}

        <div className="cbt-grid">
          <div className="card" style={{ marginTop: 0 }}>
            <div className="between">
              <b>
                Question No. {quiz.i + 1} of {quiz.qs.length}
              </b>
              <span className="pill">
                Unit {q.unit + 1} • +1 Mark
              </span>
            </div>
            <div className="tag" style={{ marginTop: 4 }}>
              {cfg.subject.units[q.unit]?.name}
            </div>

            <p className="q">{q.q}</p>

            {q.o.map((o, j) => (
              <button
                key={j}
                onClick={() => selectExamOption(j)}
                className={`opt ${picked === j ? "picked" : ""}`}
              >
                <span className="badge">{LETTERS[j]}</span>
                <span>{o}</span>
              </button>
            ))}

            <div className="row" style={{ marginTop: 14 }}>
              <button disabled={quiz.i === 0} onClick={() => goToQuestion(quiz.i - 1)}>
                ← Prev
              </button>
              <button disabled={picked === undefined} onClick={clearResponse}>
                Clear Response
              </button>
              <button className="btn-warn" onClick={markForReviewAndNext}>
                Mark for Review & Next
              </button>
              <button className="on" style={{ marginLeft: "auto" }} onClick={saveAndNext}>
                {quiz.i + 1 < quiz.qs.length ? "Save & Next →" : "Save & Go to Q1"}
              </button>
            </div>
          </div>

          <div style={{ display: "none" }} className="desktop-palette" />
          <div className="cbt-sidebar">{palettePanel}</div>
        </div>

        {quiz.confirmSubmit && (
          <div className="modal-backdrop">
            <div className="modal-card">
              <h1 style={{ marginTop: 0, fontSize: 20 }}>Submit Mock Test?</h1>
              <p className="sub">Review your attempt summary before final submission:</p>
              <div className="card" style={{ margin: "12px 0" }}>
                <div className="between"><span>Total Questions</span><b>{quiz.qs.length}</b></div>
                <div className="between"><span>Answered</span><b style={{ color: "var(--ok)" }}>{answeredCount}</b></div>
                <div className="between"><span>Unanswered</span><b style={{ color: "var(--bad)" }}>{quiz.qs.length - answeredCount}</b></div>
                <div className="between"><span>Marked for Review</span><b style={{ color: "var(--warn)" }}>{markedCount}</b></div>
              </div>
              <div className="row">
                <button
                  style={{ flex: 1 }}
                  onClick={() => setQuiz({ ...quiz, confirmSubmit: false })}
                >
                  Resume Test
                </button>
                <button className="btn-ok" style={{ flex: 1 }} onClick={finishExam}>
                  Confirm Submit
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    );
  }

  // ---- RESULT & ANALYTICS ----
  const score = quiz.log.filter((l) => l.correct).length;
  const total = quiz.qs.length || 1;
  const pct = Math.round((100 * score) / total);
  const verdict =
    pct >= 75 ? "Distinction!" : pct >= 40 ? "Passed — Keep Practicing" : "Needs Revision";

  // Unit-wise breakdown for this attempt
  const unitMap = new Map();
  quiz.log.forEach((entry) => {
    const u = unitMap.get(entry.unit) || { unit: entry.unit, correct: 0, total: 0 };
    u.total += 1;
    if (entry.correct) u.correct += 1;
    unitMap.set(entry.unit, u);
  });
  const unitRows = Array.from(unitMap.values()).sort((a, b) => a.unit - b.unit);

  const filteredQs = quiz.qs
    .map((q, idx) => ({ q, idx, entry: quiz.log[idx] }))
    .filter(({ q, entry }) => {
      const ok = entry && entry.picked === q.a;
      if (reviewFilter === "wrong") return !ok;
      if (reviewFilter === "correct") return ok;
      return true;
    });

  return (
    <main>
      <div className="card center">
        <span className={`pill ${pct >= 70 ? "ok" : pct >= 40 ? "warn" : "bad"}`}>
          {cfg.mode === "exam" ? "CBT Mock Test Result" : "Practice Result"}
        </span>
        <div className="big">
          {score}/{total}
        </div>
        <p style={{ margin: "4px 0" }}>
          <b>{pct}%</b> • {verdict}
        </p>
        <small>
          {cfg.subject.code} — {cfg.subject.name} • Time: {formatTime(lastDuration)}
        </small>
      </div>

      {unitRows.length > 0 && (
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Unit-Wise Performance</h2>
          {unitRows.map((u) => {
            const upct = Math.round((100 * u.correct) / u.total);
            return (
              <div className="review-item" key={u.unit}>
                <div className="between">
                  <b>
                    Unit {u.unit + 1}: {cfg.subject.units[u.unit]?.name}
                  </b>
                  <span className={`pill ${upct >= 70 ? "ok" : upct >= 40 ? "warn" : "bad"}`}>
                    {u.correct}/{u.total} ({upct}%)
                  </span>
                </div>
                <div className="bar" style={{ marginTop: 6, marginBottom: 0 }}>
                  <i style={{ width: upct + "%" }} />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {err && <p className="msg">{err}</p>}

      <div className="row">
        <button className="on" style={{ flex: 1 }} disabled={busy} onClick={() => generate()}>
          {busy ? "Preparing…" : "Retake New Test"}
        </button>
        <button style={{ flex: 1 }} onClick={() => setView("setup")}>
          Change Units / Mode
        </button>
        <button style={{ flex: 1 }} onClick={() => setView("home")}>
          All Subjects
        </button>
      </div>

      <button className="go alt" onClick={() => setShowReview(!showReview)}>
        {showReview ? "Hide Answer Sheet" : "Show Answer Sheet"}
      </button>

      {showReview && (
        <div className="card" style={{ marginTop: 12 }}>
          <div className="between" style={{ flexWrap: "wrap", gap: 8 }}>
            <h2 style={{ margin: 0 }}>Answer Key & Explanations</h2>
            <div className="row">
              {[
                ["all", "All"],
                ["wrong", "Wrong / Skipped"],
                ["correct", "Correct"],
              ].map(([key, label]) => (
                <button
                  key={key}
                  className={`chip ${reviewFilter === key ? "on" : ""}`}
                  onClick={() => setReviewFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {filteredQs.length === 0 && (
            <p className="sub" style={{ marginBottom: 0 }}>
              No questions match this filter.
            </p>
          )}

          {filteredQs.map(({ q, idx, entry }) => {
            const picked = entry ? entry.picked : -1;
            const ok = picked === q.a;
            return (
              <div className="review-item" key={q.id || idx}>
                <div className="between">
                  <small>
                    Question {idx + 1} • Unit {q.unit + 1}
                  </small>
                  <span className={`pill ${ok ? "ok" : "bad"}`}>
                    {ok ? "Correct" : picked === -1 ? "Skipped" : "Incorrect"}
                  </span>
                </div>
                <p style={{ fontWeight: 600, margin: "6px 0" }}>{q.q}</p>
                {picked >= 0 && !ok && (
                  <small style={{ color: "var(--bad)" }}>
                    Your answer: {LETTERS[picked]}. {q.o[picked]}
                  </small>
                )}
                <small style={{ color: "var(--ok)" }}>
                  Correct answer: {LETTERS[q.a]}. {q.o[q.a]}
                </small>
                {q.e && <small style={{ marginTop: 4 }}>{q.e}</small>}
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
