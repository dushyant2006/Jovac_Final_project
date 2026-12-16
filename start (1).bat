@echo off
setlocal
cd /d "%~dp0"
set "ROOT=%CD%"
set "PY=%ROOT%\backend\.venv\Scripts\python.exe"
if not exist "%PY%" goto fail

docker info >nul 2>&1
if errorlevel 1 start "" "C:\Program Files\Docker\Docker\Docker Desktop.exe"
set /a tries=0
:dockerwait
docker info >nul 2>&1
if not errorlevel 1 goto databases
set /a tries+=1
if %tries% geq 60 goto fail
timeout /t 3 /nobreak >nul
goto dockerwait
:databases
docker compose up -d
if errorlevel 1 goto fail
cd /d "%ROOT%\backend"
set /a tries=0
:dbwait
echo Checking database readiness...
"%PY%" -c "from app.store import db,graph,vectors; c=db(); c.execute('SELECT 1'); c.close(); g=graph(); g.verify_connectivity(); g.close(); v=vectors(); v.get_collections(); v.close()"
if not errorlevel 1 goto backend
set /a tries+=1
if %tries% geq 40 goto fail
timeout /t 5 /nobreak >nul
goto dbwait
:backend
curl.exe -fsS --max-time 3 http://127.0.0.1:8000/cases >nul 2>&1
if errorlevel 1 start "LexGraph Backend" cmd /k ".venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000"
set /a tries=0
:apiwait
curl.exe -fsS --max-time 3 http://127.0.0.1:8000/cases >nul 2>&1
if not errorlevel 1 goto frontend
set /a tries+=1
if %tries% geq 60 goto fail
timeout /t 2 /nobreak >nul
goto apiwait
:frontend
cd /d "%ROOT%\frontend"
curl.exe -fsS --max-time 3 http://localhost:5173/ >nul 2>&1
if errorlevel 1 start "LexGraph Frontend" cmd /k "npm run dev -- --port 5173 --strictPort"
set /a tries=0
:webwait
curl.exe -fsS --max-time 3 http://localhost:5173/ >nul 2>&1
if not errorlevel 1 goto ready
set /a tries+=1
if %tries% geq 60 goto fail
timeout /t 2 /nobreak >nul
goto webwait
:ready
start "" http://localhost:5173/
exit /b 0
:fail
echo Startup failed. Check the messages above and any server terminals.
pause
exit /b 1
