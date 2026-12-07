# Syllabus Quiz (MSBTE Mobile PWA)

Mobile-first Progressive Web App (PWA) for MSBTE academic study, featuring **Instant Practice Mode** and **Timed Exam Mode** with a built-in 100-question MCQ bank (plus optional Claude AI generation).

## Run Locally (Zero Database Setup)

1. **Server** (Terminal 1):
   ```bash
   cd quiz-app/server
   npm.cmd install
   npm.cmd run dev
   ```
   Runs on `http://localhost:5000` using local JSON storage (`server/data/db.json`).
   *(Optional: add `ANTHROPIC_API_KEY` to `server/.env` to generate unlimited AI questions on top of the built-in bank.)*

2. **Client** (Terminal 2):
   ```bash
   cd quiz-app/client
   npm.cmd install
   npm.cmd run dev
   ```
   Runs on `http://localhost:5173`.

## Use on Your Mobile Like an App
1. Connect your phone and PC to the **same Wi-Fi**.
2. Find your PC's local IP address (`ipconfig` on Windows) and open `http://<YOUR-PC-IP>:5173` in Chrome (Android) or Safari (iOS).
3. Tap **Install** (or **Add to Home Screen** in browser menu) to launch it full-screen like a native app.

## Add More Subjects
Edit `server/data/subjects.js` and add matching questions in `server/data/questionBank.js`, then restart the server.
