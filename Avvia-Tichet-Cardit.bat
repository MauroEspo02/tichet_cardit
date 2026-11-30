@echo off
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo Installa Node.js 22 LTS da https://nodejs.org/ e riprova.
  pause
  exit /b 1
)
start "Tichet Cardit - Board" cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:8080/board"
node server/local.mjs
pause
