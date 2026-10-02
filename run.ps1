<#
.SYNOPSIS
  Compila e abre o site do portfólio.

.EXAMPLE
  .\run.ps1          # compila e serve em http://localhost:5190
  .\run.ps1 -Dev     # Vite com hot reload na mesma porta
  .\run.ps1 -Build   # só gera a pasta dist\, pronta para publicar
#>
param(
    [switch]$Dev,
    [switch]$Build,
    [switch]$NoBrowser
)

$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot

function Step($msg) { Write-Host "`n==> $msg" -ForegroundColor Yellow }
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host 'Faltando: node. Instale Node 22+ em https://nodejs.org/' -ForegroundColor Red
    exit 1
}

if (-not (Test-Path node_modules)) {
    Step 'Instalando dependências'
    npm install --no-audit --no-fund
    if ($LASTEXITCODE) { throw 'npm install falhou' }
}

if ($Dev) {
    if (-not $NoBrowser) { Start-Process 'http://localhost:5190' }
    npm run dev
    exit $LASTEXITCODE
}

Step 'Checando tipos e compilando'
npm run build
if ($LASTEXITCODE) { throw 'build falhou' }
if ($Build) {
    Write-Host "`nSite pronto em dist\. É só publicar essa pasta." -ForegroundColor Green
    exit 0
}

Step 'Servindo em http://localhost:5190  (Ctrl+C para parar)'
if (-not $NoBrowser) { Start-Process 'http://localhost:5190' }
npm run preview
