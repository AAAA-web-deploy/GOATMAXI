$ErrorActionPreference = "Stop"
$repo = Split-Path -Parent $PSScriptRoot
$node = "C:\Program Files\nodejs\node.exe"
$logDir = Join-Path $repo "data\logs"
New-Item -ItemType Directory -Force -Path $logDir | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $repo "data") | Out-Null

$listening = netstat -ano | Select-String -Pattern ":8803\s+.*LISTENING"
if ($listening) {
  Write-Host "Crypto Goat analytics already listening on 8803"
  exit 0
}

$env:HOST = "127.0.0.1"
$env:PORT = "8803"
$env:NODE_ENV = "production"
$env:TRUST_PROXY = "1"
$env:TRUSTED_PROXIES = "127.0.0.1,::1"
$env:TRUSTED_IP_HEADER = "x-forwarded-for"
$env:ALLOWED_ORIGINS = "https://cryptogoat.live,https://www.cryptogoat.live,http://cryptogoat.live,http://www.cryptogoat.live,https://cryptogoat.103.161.35.238.sslip.io,https://aaaa-web-deploy.github.io,http://127.0.0.1:8803,http://localhost:8803"
$env:GOAT_DIST = $repo
$env:GOAT_DATA_DIR = Join-Path $repo "data"
if (-not $env:DASHBOARD_PASSWORD) {
  $env:DASHBOARD_PASSWORD = "AAAA"
}

Start-Process -FilePath $node `
  -ArgumentList "--experimental-strip-types","server/index.ts" `
  -WorkingDirectory $repo `
  -WindowStyle Hidden `
  -RedirectStandardOutput (Join-Path $logDir "node.out.log") `
  -RedirectStandardError (Join-Path $logDir "node.err.log")

Start-Sleep -Seconds 2
$listening = netstat -ano | Select-String -Pattern ":8803\s+.*LISTENING"
if (-not $listening) {
  Write-Error "Crypto Goat analytics failed to start. Check data\logs\node.err.log"
  exit 1
}
Write-Host "Crypto Goat analytics listening on 127.0.0.1:8803"
