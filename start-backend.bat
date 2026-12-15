@echo off
setlocal enabledelayedexpansion
title Yatraverse FastAPI Backend

set "PROJECT_ROOT=%~dp0"
if "%PROJECT_ROOT:~-1%"=="\" set "PROJECT_ROOT=%PROJECT_ROOT:~0,-1%"
set "BACKEND_DIR=%PROJECT_ROOT%\Backend"
set "LOG_DIR=%BACKEND_DIR%\logs"
set "LOG_FILE=%LOG_DIR%\backend.log"
set "PYTHON_EXE=C:\Users\makra\AppData\Local\Programs\Python\Python313\python.exe"

if not exist "%PYTHON_EXE%" (
    for /f "delims=" %%P in ('where python 2^>nul') do (
        set "PYTHON_EXE=%%P"
        goto :PYTHON_FOUND
    )
    echo [ERROR] Python executable not found.
    exit /b 1
)
:PYTHON_FOUND

if not exist "%LOG_DIR%" mkdir "%LOG_DIR%"

netstat -ano | findstr ":8000 " | findstr "LISTENING" >nul 2>&1
if %errorlevel% equ 0 (
    echo [INFO] FastAPI backend is already running on http://127.0.0.1:8000. Skipping duplicate launch.
    exit /b 0
)

echo [%date% %time%] Checking port 8000 for existing Yatraverse backend... >> "%LOG_FILE%"

cd /d "%BACKEND_DIR%"

:RUN_LOOP
echo [%date% %time%] [INFO] Starting Yatraverse FastAPI backend (app.main:app) on 127.0.0.1:8000... >> "%LOG_FILE%"
echo [INFO] Starting Yatraverse FastAPI backend on http://127.0.0.1:8000...
"%PYTHON_EXE%" -m uvicorn app.main:app --host 127.0.0.1 --port 8000 >> "%LOG_FILE%" 2>&1
set "EXIT_CODE=%errorlevel%"

echo [%date% %time%] [WARN] Backend process exited with code %EXIT_CODE%. >> "%LOG_FILE%"

if "%EXIT_CODE%"=="0" (
    echo [%date% %time%] [INFO] Clean shutdown detected. Exiting. >> "%LOG_FILE%"
    exit /b 0
)

netstat -ano | findstr ":8000 " | findstr "LISTENING" >nul 2>&1
if %errorlevel% equ 0 (
    echo [%date% %time%] [INFO] Port 8000 is now occupied by another instance. Exiting loop. >> "%LOG_FILE%"
    exit /b 0
)

echo [%date% %time%] [INFO] Restarting backend in 5 seconds... >> "%LOG_FILE%"
timeout /t 5 /nobreak >nul
goto :RUN_LOOP
