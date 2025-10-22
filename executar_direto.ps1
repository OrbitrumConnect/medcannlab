# Script simples para executar o projeto diretamente
# Resolve o problema do acento no caminho

Write-Host "=== EXECUTANDO PROJETO DIRETAMENTE ===" -ForegroundColor Green
Write-Host ""

# Definir caminho atual (com acento)
$caminhoProjeto = "C:\Users\phpg6\OneDrive\Área de Trabalho\medcannlab30"

Write-Host "Caminho do projeto: $caminhoProjeto" -ForegroundColor Yellow

# Verificar se o projeto existe
if (-not (Test-Path $caminhoProjeto)) {
    Write-Host "❌ Projeto não encontrado!" -ForegroundColor Red
    exit 1
}

# Verificar se package.json existe
if (-not (Test-Path "$caminhoProjeto\package.json")) {
    Write-Host "❌ package.json não encontrado!" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Projeto encontrado!" -ForegroundColor Green

# Navegar para o diretório do projeto
Write-Host "Navegando para o diretório do projeto..." -ForegroundColor Yellow
Set-Location $caminhoProjeto

# Verificar diretório atual
$diretorioAtual = Get-Location
Write-Host "Diretório atual: $diretorioAtual" -ForegroundColor Cyan

# Verificar se node_modules existe
if (-not (Test-Path "node_modules")) {
    Write-Host "Instalando dependências..." -ForegroundColor Yellow
    npm install
} else {
    Write-Host "✅ Dependências já instaladas!" -ForegroundColor Green
}

Write-Host ""
Write-Host "=== INICIANDO SERVIDOR ===" -ForegroundColor Green
Write-Host "Servidor será aberto em: http://localhost:5173" -ForegroundColor Cyan
Write-Host "Pressione Ctrl+C para parar" -ForegroundColor Yellow
Write-Host ""

# Iniciar servidor
npm run dev
