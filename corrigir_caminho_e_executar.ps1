# Script para corrigir problema de acento no caminho e executar o projeto
# Autor: Assistente IA
# Data: $(Get-Date)

Write-Host "=== CORRIGINDO PROBLEMA DE ACENTO NO CAMINHO ===" -ForegroundColor Green
Write-Host ""

# Definir caminhos
$caminhoAtual = "C:\Users\phpg6\OneDrive\Área de Trabalho\medcannlab30"
$caminhoNovo = "C:\Users\phpg6\OneDrive\Desktop\medcannlab30"
$caminhoAlternativo = "C:\Projects\medcannlab30"

Write-Host "Caminho atual (com acento): $caminhoAtual" -ForegroundColor Yellow
Write-Host "Caminho desejado (sem acento): $caminhoNovo" -ForegroundColor Yellow
Write-Host ""

# Verificar se o projeto existe no caminho atual
if (Test-Path $caminhoAtual) {
    Write-Host "✅ Projeto encontrado no caminho atual!" -ForegroundColor Green
    
    # Verificar se package.json existe
    if (Test-Path "$caminhoAtual\package.json") {
        Write-Host "✅ package.json encontrado!" -ForegroundColor Green
    } else {
        Write-Host "❌ package.json NÃO encontrado!" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "❌ Projeto não encontrado no caminho atual!" -ForegroundColor Red
    exit 1
}

# Tentar criar o diretório Desktop se não existir
if (-not (Test-Path "C:\Users\phpg6\OneDrive\Desktop")) {
    Write-Host "Criando diretório Desktop..." -ForegroundColor Yellow
    New-Item -ItemType Directory -Path "C:\Users\phpg6\OneDrive\Desktop" -Force | Out-Null
}

# Verificar se já existe no caminho sem acento
if (Test-Path $caminhoNovo) {
    Write-Host "⚠️  Já existe uma pasta no caminho sem acento. Removendo..." -ForegroundColor Yellow
    Remove-Item -Path $caminhoNovo -Recurse -Force
}

Write-Host "Copiando projeto para caminho sem acento..." -ForegroundColor Yellow
try {
    # Copiar o projeto inteiro
    Copy-Item -Path $caminhoAtual -Destination $caminhoNovo -Recurse -Force
    Write-Host "✅ Projeto copiado com sucesso!" -ForegroundColor Green
} catch {
    Write-Host "❌ Erro ao copiar projeto: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "Tentando caminho alternativo..." -ForegroundColor Yellow
    
    # Tentar caminho alternativo
    if (-not (Test-Path "C:\Projects")) {
        New-Item -ItemType Directory -Path "C:\Projects" -Force | Out-Null
    }
    
    if (Test-Path $caminhoAlternativo) {
        Remove-Item -Path $caminhoAlternativo -Recurse -Force
    }
    
    Copy-Item -Path $caminhoAtual -Destination $caminhoAlternativo -Recurse -Force
    $caminhoNovo = $caminhoAlternativo
    Write-Host "✅ Projeto copiado para caminho alternativo!" -ForegroundColor Green
}

# Navegar para o novo diretório
Write-Host "Navegando para o novo diretório..." -ForegroundColor Yellow
Set-Location $caminhoNovo

# Verificar se estamos no diretório correto
$diretorioAtual = Get-Location
Write-Host "Diretório atual: $diretorioAtual" -ForegroundColor Cyan

# Verificar se package.json existe no novo local
if (Test-Path "package.json") {
    Write-Host "✅ package.json encontrado no novo local!" -ForegroundColor Green
} else {
    Write-Host "❌ package.json NÃO encontrado no novo local!" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "=== INSTALANDO DEPENDÊNCIAS ===" -ForegroundColor Green
Write-Host ""

# Limpar cache do npm
Write-Host "Limpando cache do npm..." -ForegroundColor Yellow
npm cache clean --force

# Instalar dependências
Write-Host "Instalando dependências..." -ForegroundColor Yellow
try {
    npm install
    Write-Host "✅ Dependências instaladas com sucesso!" -ForegroundColor Green
} catch {
    Write-Host "❌ Erro ao instalar dependências: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "Tentando com --legacy-peer-deps..." -ForegroundColor Yellow
    npm install --legacy-peer-deps
}

Write-Host ""
Write-Host "=== INICIANDO SERVIDOR DE DESENVOLVIMENTO ===" -ForegroundColor Green
Write-Host ""

# Iniciar servidor de desenvolvimento
Write-Host "Iniciando servidor de desenvolvimento..." -ForegroundColor Yellow
Write-Host "O servidor será aberto em: http://localhost:5173" -ForegroundColor Cyan
Write-Host "Pressione Ctrl+C para parar o servidor" -ForegroundColor Yellow
Write-Host ""

try {
    npm run dev
} catch {
    Write-Host "❌ Erro ao iniciar servidor: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "Tentando com comando alternativo..." -ForegroundColor Yellow
    npx vite
}

Write-Host ""
Write-Host "=== SCRIPT FINALIZADO ===" -ForegroundColor Green
Write-Host "Projeto movido para: $caminhoNovo" -ForegroundColor Cyan
Write-Host "Para futuras execuções, use: cd `"$caminhoNovo`" && npm run dev" -ForegroundColor Cyan
