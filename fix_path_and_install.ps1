# Script para corrigir problema de encoding e instalar dependências
# Configurar encoding UTF-8
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host "=== CORRIGINDO PROBLEMA DE ENCODING E INSTALANDO DEPENDÊNCIAS ===" -ForegroundColor Green

# Obter o diretório atual do script
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Write-Host "Diretório do script: $scriptDir" -ForegroundColor Yellow

# Verificar se package.json existe
$packageJsonPath = Join-Path $scriptDir "package.json"
if (Test-Path $packageJsonPath) {
    Write-Host "✓ package.json encontrado em: $packageJsonPath" -ForegroundColor Green
} else {
    Write-Host "✗ package.json NÃO encontrado em: $packageJsonPath" -ForegroundColor Red
    exit 1
}

# Navegar para o diretório correto
Set-Location $scriptDir
Write-Host "Navegando para: $scriptDir" -ForegroundColor Yellow

# Verificar se estamos no diretório correto
$currentDir = Get-Location
Write-Host "Diretório atual: $currentDir" -ForegroundColor Yellow

# Verificar se node_modules existe
$nodeModulesPath = Join-Path $scriptDir "node_modules"
if (Test-Path $nodeModulesPath) {
    Write-Host "✓ node_modules já existe" -ForegroundColor Green
} else {
    Write-Host "✗ node_modules não existe, será criado" -ForegroundColor Yellow
}

# Executar npm install
Write-Host "Executando npm install..." -ForegroundColor Green
try {
    # Primeira tentativa: npm install normal
    npm install
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ npm install executado com sucesso!" -ForegroundColor Green
    } else {
        Write-Host "⚠ Primeira tentativa falhou, tentando com --legacy-peer-deps..." -ForegroundColor Yellow
        npm install --legacy-peer-deps
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✓ npm install executado com sucesso (--legacy-peer-deps)!" -ForegroundColor Green
        } else {
            Write-Host "⚠ Segunda tentativa falhou, tentando com --force..." -ForegroundColor Yellow
            npm install --force
            
            if ($LASTEXITCODE -eq 0) {
                Write-Host "✓ npm install executado com sucesso (--force)!" -ForegroundColor Green
            } else {
                Write-Host "✗ Todas as tentativas falharam" -ForegroundColor Red
                Write-Host "Verifique sua conexão com a internet e tente novamente." -ForegroundColor Yellow
                exit 1
            }
        }
    }
} catch {
    Write-Host "✗ Erro ao executar npm install: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

Write-Host "=== INSTALAÇÃO CONCLUÍDA ===" -ForegroundColor Green
Write-Host "Para executar o projeto, use: npm run dev" -ForegroundColor Cyan
