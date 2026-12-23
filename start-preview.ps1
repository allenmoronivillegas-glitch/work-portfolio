$ErrorActionPreference = 'Stop'
$hostAddress = '127.0.0.1'
$port = 4173
$serverScript = Join-Path $PSScriptRoot 'preview-server.js'
$pidFile = Join-Path $env:TEMP 'allen-work-portfolio-preview-4173.pid'
$stdoutLog = Join-Path $env:TEMP 'allen-work-portfolio-preview-4173.log'
$stderrLog = Join-Path $env:TEMP 'allen-work-portfolio-preview-4173-error.log'
$url = "http://${hostAddress}:${port}/#contact"

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    throw 'Node.js was not found. Install or enable Node.js, then run this script again.'
}
if (-not (Test-Path $serverScript)) {
    throw "Preview server script not found: $serverScript"
}

$listener = Get-NetTCPConnection -LocalAddress $hostAddress -LocalPort $port -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
if ($listener) {
    try {
        $health = Invoke-WebRequest -UseBasicParsing -Uri "http://${hostAddress}:${port}/__health" -Method Get -TimeoutSec 3
        if ($health.StatusCode -eq 200 -and $health.Headers['X-Portfolio-Preview'] -eq 'work-portfolio-review') {
            Write-Host "The isolated portfolio preview is already running on port $port."
            Start-Process $url
            return
        }
        throw "Port $port is serving a different application. Stop that server before starting this preview."
    } catch {
        throw "Port $port is already occupied or unavailable. Stop the existing process before retrying."
    }
}

$process = Start-Process -FilePath (Get-Command node).Source `
    -ArgumentList @('"' + $serverScript + '"') `
    -WorkingDirectory $PSScriptRoot `
    -WindowStyle Hidden `
    -RedirectStandardOutput $stdoutLog `
    -RedirectStandardError $stderrLog `
    -PassThru
Set-Content -Path $pidFile -Value $process.Id -Encoding ASCII

$ready = $false
for ($i = 0; $i -lt 20; $i++) {
    Start-Sleep -Milliseconds 500
    try {
        $health = Invoke-WebRequest -UseBasicParsing -Uri "http://${hostAddress}:${port}/__health" -Method Get -TimeoutSec 2
        if ($health.StatusCode -eq 200 -and $health.Headers['X-Portfolio-Preview'] -eq 'work-portfolio-review') { $ready = $true; break }
    } catch { }
}

if (-not $ready) {
    if (Get-Process -Id $process.Id -ErrorAction SilentlyContinue) {
        Stop-Process -Id $process.Id -Force -ErrorAction SilentlyContinue
    }
    Remove-Item $pidFile -ErrorAction SilentlyContinue
    throw "Preview did not start. Check the log at $stderrLog"
}

Write-Host "Portfolio preview is running: http://${hostAddress}:${port}/"
Write-Host "Contact section: $url"
Start-Process $url
