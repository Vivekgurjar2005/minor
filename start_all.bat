@echo off
title v2cskillkart Launcher
echo ========================================================
echo Starting v2cskillkart (Backend + Frontend)...
echo ========================================================
start "v2cskillkart Backend" cmd /c "%~dp0start_backend.bat"
timeout /t 3 /nobreak >nul
start "v2cskillkart Frontend" cmd /c "%~dp0start_frontend.bat"
echo Both servers are launching in separate windows!
echo Backend:  http://127.0.0.1:8000/
echo Frontend: http://localhost:5173/
echo ========================================================
pause
