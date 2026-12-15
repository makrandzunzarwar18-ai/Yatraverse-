@echo off
title Yatraverse FastAPI Backend
echo ========================================================
echo  Starting Yatraverse FastAPI Backend (Port 8000)
echo ========================================================
cd /d %~dp0Backend
python run.py
pause
