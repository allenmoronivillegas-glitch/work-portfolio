$pidFile = Join-Path $env:TEMP 'allen-work-portfolio-preview-4173.pid'
if (-not (Test-Path $pidFile)) {
    Write-Host 'No portfolio preview process was started by start-preview.ps1.'
    return
}

$serverPid = 0
[int]::TryParse((Get-Content $pidFile -Raw).Trim(), [ref]$serverPid) | Out-Null
if ($serverPid -gt 0 -and (Get-Process -Id $serverPid -ErrorAction SilentlyContinue)) {
    $ownedProcess = Get-CimInstance Win32_Process -Filter "ProcessId = $serverPid" -ErrorAction SilentlyContinue
    if ($ownedProcess -and $ownedProcess.CommandLine -like '*preview-server.js*') {
        Stop-Process -Id $serverPid -Force
        Write-Host 'Portfolio preview stopped.'
    } else {
        Write-Warning 'The recorded PID is no longer the portfolio preview process. It was not stopped.'
    }
} else {
    Write-Host 'The recorded preview process is already stopped.'
}
Remove-Item $pidFile -ErrorAction SilentlyContinue
