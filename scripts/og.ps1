# Gera public/og.png (1200x630) a partir de scripts/og.html com o Chrome headless.
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$html = (Resolve-Path (Join-Path $PSScriptRoot 'og.html')).Path
$out = Join-Path $root 'public\og.png'
New-Item -ItemType Directory -Force (Split-Path $out) | Out-Null
# virtual-time-budget dá tempo para as fontes do Google carregarem antes da captura
& $chrome --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 `
  --window-size=1200,630 --virtual-time-budget=8000 "--screenshot=$out" "file:///$($html -replace '\\','/')" | Out-Null
Write-Host "Gerado: $out"
