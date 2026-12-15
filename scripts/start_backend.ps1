<#
.SYNOPSIS
    Starts the Yatraverse FastAPI backend on port 8000 safely.
.DESCRIPTION
    - Detects whether the backend is already running to prevent duplicate processes and port conflicts.
    - Resolves the correct Python environment (virtualenv or global Python 3.13).
    - Runs uvicorn app.main:app with hot reload from the Backend folder.
    - Emits recognizable startup patterns for VS Code background task matcher.
#>

$port = 8000
$hostAddress = "127.0.0.1"
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$workspaceRoot = Split-Path -Parent $scriptDir
$backendDir = Join-Path $workspaceRoot "Backend"

Write-Host "============================================================" -ForegroundColor Cyan
Write-Host " Yatraverse Backend Manager (FastAPI on Port $port)" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan

# 1. Detect if port 8000 is already active
$connections = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue

if ($connections) {
    $existingPid = $connections | Select-Object -ExpandProperty OwningProcess -First 1
    Write-Host "[INFO] FastAPI backend is ALREADY RUNNING on http://${hostAddress}:${port} (PID: $existingPid)." -ForegroundColor Green
    
    # Verify health endpoint
    try {
        $health = Invoke-RestMethod -Uri "http://${hostAddress}:${port}/api/health" -Method Get -TimeoutSec 3 -ErrorAction Stop
        Write-Host "[INFO] Health check verified: $($health.service) ($($health.status))." -ForegroundColor Green
    } catch {
        Write-Host "[WARN] Port $port is open, awaiting health readiness..." -ForegroundColor Yellow
    }

    Write-Host "[INFO] Skipping duplicate startup. Awaiting existing process..." -ForegroundColor Cyan
    Write-Host "INFO:     Uvicorn running on http://${hostAddress}:${port} (Existing PID: $existingPid)"
    Write-Host "INFO:     Application startup complete."

    # Keep background task runner alive by monitoring the existing process
    try {
        Wait-Process -Id $existingPid -ErrorAction SilentlyContinue
    } catch {
        while (Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue) {
            Start-Sleep -Seconds 3
        }
    }
    Write-Host "[INFO] Backend process ($existingPid) terminated." -ForegroundColor Yellow
    exit 0
}

# 2. Resolve Python executable
$pythonCandidate = $null

# Check Backend/.venv or Backend/venv
if (Test-Path (Join-Path $backendDir "venv\Scripts\python.exe")) {
    $pythonCandidate = Join-Path $backendDir "venv\Scripts\python.exe"
} elseif (Test-Path (Join-Path $backendDir ".venv\Scripts\python.exe")) {
    $pythonCandidate = Join-Path $backendDir ".venv\Scripts\python.exe"
} elseif (Test-Path (Join-Path $workspaceRoot ".venv\Scripts\python.exe")) {
    $pythonCandidate = Join-Path $workspaceRoot ".venv\Scripts\python.exe"
} else {
    $cmd = Get-Command python -ErrorAction SilentlyContinue
    if ($cmd) {
        $pythonCandidate = $cmd.Source
    } else {
        $fallback = "C:\Users\makra\AppData\Local\Programs\Python\Python313\python.exe"
        if (Test-Path $fallback) {
            $pythonCandidate = $fallback
        }
    }
}

if (-not $pythonCandidate) {
    Write-Host "[ERROR] Could not find Python executable. Please verify Python is installed." -ForegroundColor Red
    exit 1
}

Write-Host "[INFO] Using Python: $pythonCandidate" -ForegroundColor DarkGray
Write-Host "[INFO] Backend Directory: $backendDir" -ForegroundColor DarkGray
Write-Host "[INFO] Starting Uvicorn (app.main:app) on http://${hostAddress}:${port} with reload..." -ForegroundColor Green
Write-Host "INFO:     Starting Yatraverse FastAPI backend..."

Set-Location -Path $backendDir
& $pythonCandidate -m uvicorn app.main:app --host $hostAddress --port $port --reload
