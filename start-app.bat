@echo off
echo Starting Syllabus Quiz Server and Client...
start "Quiz Server" cmd /k "cd /d "%~dp0server" && node index.js"
start "Quiz Client" cmd /k "cd /d "%~dp0client" && npm.cmd run dev"
echo.
echo Both windows started!
echo Open http://localhost:5173 on your PC, or http://YOUR-PC-IP:5173 on your mobile (same Wi-Fi).
pause
