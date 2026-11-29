@echo off
title v2cskillkart Django Backend Server
echo ========================================================
echo Starting v2cskillkart Backend (Django REST Framework)...
echo ========================================================
cd /d "%~dp0backend"
call venv\Scripts\activate.bat
python manage.py runserver 127.0.0.1:8000
pause
