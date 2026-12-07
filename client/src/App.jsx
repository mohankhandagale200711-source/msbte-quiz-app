import { useEffect, useState } from "react";
import { api } from "./api.js";

const LETTERS = "ABCD";
const LOCAL_ATTEMPTS_KEY = "msbte_quiz_attempts_v1";

function formatTime(sec) {
  const s = Math.max(0, sec);
  const m = Math.floor(s / 60);
  const r = s % 60;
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
  const [authed, setAuthed] = useState(!!localStorage.getItem("token"));
  const [userName, setUserName] = useState(localStorage.getItem("userName") || "Student");
  const [view, setView] = useState("home");
  const [subjects, setSubjects] = useState([]);
  const [stats, setStats] = useState({ unitStats: [], recentAttempts: [] });
  const [cfg, setCfg] = useState({
    subject: null,
    units: [],
    count: 10,
    level: "Mixed",
    mode: "practice", // "practice" | "exam"
  });
  const [quiz, setQuiz] = useState({
    qs: [],
    i: 0,
    picked: null,
    answers: {},
    flagged: {},
    log: [],
    startedAt: 0,
    timeLeft: 0,
    showPalette: false,
  });
  const [lastDuration, setLastDuration] = useState(0);
  const [showReview, setShowReview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const load = () => {
    const local = computeLocalStats();
    if (local.recentAttempts.length) setStats(local);
    api("/subjects").then(setSubjects).catch(() => {});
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
    if (authed) load();
  }, [authed]);

  // Countdown timer for Timed Exam Mode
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

  // Auto-submit when timer hits 0 in Exam Mode
  useEffect(() => {
    if (view === "quiz" && cfg.mode === "exam" && quiz.qs.length > 0 && quiz.timeLeft === 0) {
      finishExam();
    }
  }, [quiz.timeLeft, view, cfg.mode]);

  if (!authed) {
    return (
      <Auth
        onDone={(name) => {
          setUserName(name || "Student");
          setAuthed(true);
        }}
      />
    );
  }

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

  async function generate() {
    setBusy(true);
    setErr("");
    try {
      const qs = await api("/quiz/generate", {
        subjectId: cfg.subject._id,
        units: cfg.units,
        count: cfg.count,
        level: cfg.level,
      });
      setQuiz({
        qs,
        i: 0,
        picked: null,
        answers: {},
        flagged: {},
        log: [],
        startedAt: Date.now(),
        timeLeft: qs.length * 60, // 1 min per question in Exam Mode
        showPalette: false,
      });
      setShowReview(false);
      setView("quiz");
    } catch (e) {
      setErr(e.message);
    }
    setBusy(false);
  }

  function answerPractice(j) {
    const q = quiz.qs[quiz.i];
    setQuiz({
      ...quiz,
      picked: j,
      log: [...quiz.log, { question: q.id, unit: q.unit, picked: j, correct: j === q.a }],
    });
  }

  function selectExamOption(j) {
    setQuiz((prev) => ({
      ...prev,
      answers: { ...prev.answers, [prev.i]: j },
    }));
  }

  function toggleFlag() {
    setQuiz((prev) => ({
      ...prev,
      flagged: { ...prev.flagged, [prev.i]: !prev.flagged[prev.i] },
    }));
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

  async function nextPractice() {
    if (quiz.i + 1 < quiz.qs.length) {
      return setQuiz({ ...quiz, i: quiz.i + 1, picked: null });
    }
    const dur = Math.max(1, Math.round((Date.now() - quiz.startedAt) / 1000));
    setLastDuration(dur);
    await recordAttempt("practice", quiz.log, dur);
  }

  async function finishExam() {
    const dur = Math.max(1, Math.round((Date.now() - quiz.startedAt) / 1000));
    const finalLog = quiz.qs.map((q, idx) => {
      const picked = quiz.answers[idx] ?? -1;
      return { question: q.id, unit: q.unit, picked, correct: picked === q.a };
    });
    setQuiz((prev) => ({ ...prev, log: finalLog }));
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
    return (
      <main>
        <div className="topbar">
          <div className="brand">
            <div className="logo">Q</div>
            <div>
              <h1 style={{ margin: 0, fontSize: 20 }}>Syllabus Quiz</h1>
              <small>Hi {userName} • MSBTE Study App</small>
            </div>
          </div>
          <button
            className="link"
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("userName");
              setAuthed(false);
            }}
          >
            Log out
          </button>
        </div>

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

        <h2>Your Subjects</h2>
        {subjects.map((s) => {
          const sa = subjectAcc(s._id);
          return (
            <div className="card" key={s._id}>
              <div className="between">
                <div>
                  <b>{s.name}</b>
                  <div className="tag">
                    Course {s.code} • {s.units.length} Units
                  </div>
                </div>
                {sa && <span className="pill">{sa.pct}% avg</span>}
              </div>
              {sa && (
                <div className="bar" style={{ marginTop: 10, marginBottom: 4 }}>
                  <i style={{ width: sa.pct + "%" }} />
                </div>
              )}
              <button className="go small" onClick={() => pick(s)}>
                Start Study / Exam
              </button>
            </div>
          );
        })}

        {stats.recentAttempts.length > 0 && (
          <>
            <h2>Recent Activity</h2>
            <div className="card">
              {stats.recentAttempts.slice(0, 5).map((a) => {
                const subj = subjects.find((s) => s._id === a.subject);
                const pct = a.total ? Math.round((100 * a.score) / a.total) : 0;
                return (
                  <div className="review-item between" key={a.id}>
                    <div>
                      <b>{subj?.name || "Quiz"}</b>
                      <small>
                        {a.mode === "exam" ? "Timed Exam" : "Practice"}
                        {a.durationSec ? ` • ${formatTime(a.durationSec)}` : ""}
                      </small>
                    </div>
                    <span className={`pill ${pct >= 70 ? "" : pct >= 40 ? "warn" : "bad"}`}>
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
          Course {cfg.subject.code}
        </p>

        <h2>Study Mode</h2>
        <div className="mode-grid">
          <button
            className={`mode-card ${cfg.mode === "practice" ? "on" : ""}`}
            onClick={() => setCfg({ ...cfg, mode: "practice" })}
          >
            <b>Instant Practice</b>
            <small>See right answer & explanation immediately after each question.</small>
          </button>
          <button
            className={`mode-card ${cfg.mode === "exam" ? "on" : ""}`}
            onClick={() => setCfg({ ...cfg, mode: "exam" })}
          >
            <b>Timed Exam</b>
            <small>Countdown timer, question palette & final score review.</small>
          </button>
        </div>

        <div className="between" style={{ marginTop: 18 }}>
          <h2 style={{ margin: 0 }}>Units</h2>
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

        <h2>Questions</h2>
        <div className="row">
          {[5, 10, 15, 20].map((n) => (
            <button
              key={n}
              className={cfg.count === n ? "on" : ""}
              onClick={() => setCfg({ ...cfg, count: n })}
            >
              {n} Qs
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
        <button className="go" disabled={busy || !cfg.units.length} onClick={generate}>
          {busy
            ? "Preparing questions…"
            : cfg.mode === "exam"
            ? `Start Timed Exam (${cfg.count} min)`
            : "Start Practice Quiz"}
        </button>
      </main>
    );
  }

  // ---- QUIZ (PRACTICE & EXAM) ----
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
            <span className="pill">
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
              {q.level && <span className="tag">{q.level}</span>}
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
              {quiz.i + 1 < quiz.qs.length ? "Next Question →" : "See Result"}
            </button>
          )}
        </main>
      );
    }

    // TIMED EXAM MODE
    const picked = quiz.answers[quiz.i];
    const answeredCount = Object.keys(quiz.answers).length;
    return (
      <main>
        <div className="meta">
          <span>
            Q {quiz.i + 1}/{quiz.qs.length} ({answeredCount} answered)
          </span>
          <span className={`timer ${quiz.timeLeft <= 60 ? "low" : ""}`}>
            ⏱ {formatTime(quiz.timeLeft)}
          </span>
        </div>
        <div className="bar">
          <i style={{ width: `${(100 * answeredCount) / quiz.qs.length}%` }} />
        </div>

        <div className="card">
          <div className="between">
            <span className="tag">
              Unit {q.unit + 1}: {cfg.subject.units[q.unit]?.name}
            </span>
            <button className="chip" onClick={toggleFlag}>
              {quiz.flagged[quiz.i] ? "★ Marked" : "☆ Mark"}
            </button>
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
        </div>

        <div className="row" style={{ marginTop: 10 }}>
          <button
            style={{ flex: 1 }}
            disabled={quiz.i === 0}
            onClick={() => setQuiz({ ...quiz, i: quiz.i - 1 })}
          >
            ← Prev
          </button>
          <button
            onClick={() => setQuiz({ ...quiz, showPalette: !quiz.showPalette })}
          >
            Grid ({answeredCount}/{quiz.qs.length})
          </button>
          {quiz.i + 1 < quiz.qs.length ? (
            <button
              className="on"
              style={{ flex: 1 }}
              onClick={() => setQuiz({ ...quiz, i: quiz.i + 1 })}
            >
              Next →
            </button>
          ) : (
            <button className="on" style={{ flex: 1 }} onClick={finishExam}>
              Submit
            </button>
          )}
        </div>

        {quiz.showPalette && (
          <div className="card">
            <div className="between">
              <b>Question Palette</b>
              <small>Tap to jump</small>
            </div>
            <div className="palette">
              {quiz.qs.map((_, idx) => {
                const isAns = quiz.answers[idx] !== undefined;
                const isFlag = quiz.flagged[idx];
                const isCur = quiz.i === idx;
                return (
                  <button
                    key={idx}
                    className={`pbtn ${isCur ? "cur" : ""} ${isFlag ? "flag" : isAns ? "ans" : ""}`}
                    onClick={() => setQuiz({ ...quiz, i: idx })}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <button className="go" onClick={finishExam}>
              Submit Exam Now
            </button>
          </div>
        )}
      </main>
    );
  }

  // ---- RESULT ----
  const score = quiz.log.filter((l) => l.correct).length;
  const total = quiz.qs.length || 1;
  const pct = Math.round((100 * score) / total);
  const verdict =
    pct >= 75 ? "Distinction!" : pct >= 40 ? "Passed — Keep Practicing" : "Needs Revision";

  return (
    <main>
      <div className="card center">
        <span className={`pill ${pct >= 70 ? "" : pct >= 40 ? "warn" : "bad"}`}>
          {cfg.mode === "exam" ? "Exam Complete" : "Practice Complete"}
        </span>
        <div className="big">
          {score}/{total}
        </div>
        <p style={{ margin: "4px 0" }}>
          <b>{pct}%</b> • {verdict}
        </p>
        <small>Time taken: {formatTime(lastDuration)}</small>
      </div>

      {err && <p className="msg">{err}</p>}

      <button className="go" disabled={busy} onClick={generate}>
        {busy ? "Preparing…" : "New Round (Fresh Questions)"}
      </button>
      <button className="go alt" onClick={() => setShowReview(!showReview)}>
        {showReview ? "Hide Answer Review" : "Review All Answers"}
      </button>
      <button className="go alt" onClick={() => setView("setup")}>
        Change Units or Mode
      </button>
      <button className="go alt" onClick={() => setView("home")}>
        Home
      </button>

      {showReview && (
        <div className="card" style={{ marginTop: 14 }}>
          <h2 style={{ marginTop: 0 }}>Answer Review</h2>
          {quiz.qs.map((q, idx) => {
            const entry = quiz.log[idx];
            const picked = entry ? entry.picked : -1;
            const ok = picked === q.a;
            return (
              <div className="review-item" key={q.id || idx}>
                <div className="between">
                  <small>Question {idx + 1}</small>
                  <span className={`pill ${ok ? "" : "bad"}`}>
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

function Auth({ onDone }) {
  const [mode, setMode] = useState("login");
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      const d = await api("/auth/" + mode, f);
      localStorage.setItem("token", d.token);
      localStorage.setItem("userName", d.name || "Student");
      onDone(d.name);
    } catch (x) {
      setErr(x.message);
    }
    setBusy(false);
  };

  const guestLogin = async () => {
    setErr("");
    setBusy(true);
    try {
      const d = await api("/auth/guest", {});
      localStorage.setItem("token", d.token);
      localStorage.setItem("userName", d.name || "Student");
      onDone(d.name);
    } catch (x) {
      setErr(x.message);
    }
    setBusy(false);
  };

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  return (
    <main>
      <div className="brand" style={{ marginTop: 12 }}>
        <div className="logo">Q</div>
        <div>
          <h1 style={{ margin: 0 }}>Syllabus Quiz</h1>
          <small>MSBTE Academic Study PWA</small>
        </div>
      </div>

      <p className="sub">
        {mode === "login" ? "Log in or jump straight into Quick Study" : "Create your study account"}
      </p>

      <button className="go" disabled={busy} onClick={guestLogin}>
        {busy ? "Starting…" : "Quick Study (No Sign-Up Needed)"}
      </button>

      <form onSubmit={submit} className="card" style={{ marginTop: 14 }}>
        {mode === "register" && (
          <input placeholder="Your Name" value={f.name} onChange={set("name")} />
        )}
        <input placeholder="Email" type="email" value={f.email} onChange={set("email")} />
        <input
          placeholder="Password (6+ chars)"
          type="password"
          value={f.password}
          onChange={set("password")}
        />
        {err && <p className="msg">{err}</p>}
        <button className="go alt" disabled={busy}>
          {mode === "login" ? "Log in with Email" : "Create Account"}
        </button>
      </form>

      <button
        className="link"
        onClick={() => setMode(mode === "login" ? "register" : "login")}
      >
        {mode === "login" ? "New here? Create an account" : "Have an account? Log in"}
      </button>
    </main>
  );
}
