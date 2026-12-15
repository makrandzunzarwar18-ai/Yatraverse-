<#
.SYNOPSIS
    Stops any running Yatraverse FastAPI backend process on port 8000.
#>

$port = 8000
$connections = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue

if ($connections) {
    $pids = $connections | Select-Object -ExpandProperty OwningProcess -Unique
    foreach ($p in $pids) {
        Write-Host "[INFO] Stopping backend process on port $port (PID: $p)..." -ForegroundColor Yellow
        Stop-Process -Id $p -Force -ErrorAction SilentlyContinue
    }
    Write-Host "[SUCCESS] FastAPI backend stopped." -ForegroundColor Green
} else {
    Write-Host "[INFO] No backend server was running on port $port." -ForegroundColor Cyan
}
