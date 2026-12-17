# Gera as imagens de pré-visualização (1200x630) a partir de scripts/og.html com o Chrome headless:
# public/og.png (pt-BR), public/og-pt-pt.png e public/og-en.png.
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$html = (Resolve-Path (Join-Path $PSScriptRoot 'og.html')).Path
$url = "file:///$($html -replace '\\','/')"
New-Item -ItemType Directory -Force (Join-Path $root 'public') | Out-Null
$targets = @(
  @{ File = 'og.png'; Query = '' },
  @{ File = 'og-pt-pt.png'; Query = '?lang=pt-PT' },
  @{ File = 'og-en.png'; Query = '?lang=en' }
)
foreach ($t in $targets) {
  $out = Join-Path $root "public\$($t.File)"
  # virtual-time-budget dá tempo para as fontes do Google carregarem antes da captura
  & $chrome --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 `
    --window-size=1200,630 --virtual-time-budget=8000 "--screenshot=$out" "$url$($t.Query)" | Out-Null
  Write-Host "Gerado: $out"
}
