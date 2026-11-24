@echo off
title Kshitij Portfolio - local server
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Install the LTS version from https://nodejs.org and run this file again.
  echo Node.js missing> run-local.log
  pause
  exit /b 1
)
if not exist "node_modules\next\package.json" (
  echo Installing packages - first run can take a few minutes...
  powershell -NoProfile -ExecutionPolicy Bypass -Command "cmd /c 'npm install 2>&1' | Tee-Object -FilePath run-local.log"
)
echo.
echo Starting the site... your browser will open http://localhost:3000 in a few seconds.
echo Keep this window open while you use the site. Close it to stop the server.
echo.
start "" /min cmd /c "timeout /t 15 /nobreak >nul & start http://localhost:3000"
powershell -NoProfile -ExecutionPolicy Bypass -Command "cmd /c 'npm run dev 2>&1' | Tee-Object -FilePath run-local.log -Append"
echo.
echo The server stopped. If this was unexpected, tell Claude - the details are in run-local.log
pause
