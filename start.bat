@echo off
setlocal enabledelayedexpansion
title Yatraverse Launcher

echo ========================================================
echo  Yatraverse Full Stack Launcher (Windows CMD)
echo ========================================================
echo.

:: 1. Check & Ensure MongoDB Service is Running
echo [1/3] Checking MongoDB database service...
sc query MongoDB | find "RUNNING" >nul
if %errorlevel% neq 0 (
    echo [INFO] MongoDB service is stopped. Attempting to start...
    net start MongoDB >nul 2>&1
    if !errorlevel! neq 0 (
        echo [WARN] Could not start MongoDB service automatically.
        echo        Please ensure MongoDB is installed or running at mongodb://localhost:27017
    ) else (
        echo [OK] MongoDB service started successfully.
    )
) else (
    echo [OK] MongoDB service is running.
)

:: 2. Check & Launch FastAPI Backend on Port 8000
echo.
echo [2/3] Checking FastAPI backend on port 8000...
netstat -ano | findstr :8000 | findstr LISTENING >nul
if %errorlevel% neq 0 (
    echo [INFO] Starting FastAPI backend on http://127.0.0.1:8000...
    start "Yatraverse Backend (FastAPI :8000)" cmd /k "cd /d %~dp0Backend && python run.py"
    timeout /t 2 >nul
) else (
    echo [OK] FastAPI backend is already running on port 8000.
)

:: 3. Launch React Frontend on Port 5173
echo.
echo [3/3] Starting React Vite Frontend...
cd /d %~dp0Frontend
echo [OK] Launching Frontend on http://localhost:5173
npm run dev
