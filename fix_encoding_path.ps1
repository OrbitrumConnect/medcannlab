# Script para resolver problema de codificação de caracteres no caminho
# Executa npm install no diretório correto

# Configurar encoding UTF-8 para evitar problemas com caracteres especiais
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host "=== CORRIGINDO PROBLEMA DE CODIFICAÇÃO DE CARACTERES ===" -ForegroundColor Green

# Método mais robusto para obter o diretório atual
$scriptDir = $PSScriptRoot
if (-not $scriptDir) {
    $scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
}

# Se ainda não conseguir, usar o diretório de trabalho atual
if (-not $scriptDir) {
    $scriptDir = Get-Location
}

Write-Host "Diretório do script: $scriptDir" -ForegroundColor Yellow

# Verificar se package.json existe
$packageJsonPath = Join-Path $scriptDir "package.json"
if (Test-Path $packageJsonPath) {
    Write-Host "✓ package.json encontrado em: $packageJsonPath" -ForegroundColor Green
} else {
    Write-Host "✗ package.json NÃO encontrado em: $packageJsonPath" -ForegroundColor Red
    Write-Host "Tentando localizar package.json no diretório pai..." -ForegroundColor Yellow
    
    # Tentar no diretório pai
    $parentDir = Split-Path -Parent $scriptDir
    $packageJsonPath = Join-Path $parentDir "package.json"
    if (Test-Path $packageJsonPath) {
        Write-Host "✓ package.json encontrado em: $packageJsonPath" -ForegroundColor Green
        $scriptDir = $parentDir
    } else {
        Write-Host "✗ package.json NÃO encontrado em: $packageJsonPath" -ForegroundColor Red
        exit 1
    }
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
    # Usar Start-Process para executar npm install com encoding correto
    $npmProcess = Start-Process -FilePath "npm" -ArgumentList "install" -WorkingDirectory $scriptDir -Wait -PassThru -NoNewWindow
    
    if ($npmProcess.ExitCode -eq 0) {
        Write-Host "✓ npm install executado com sucesso!" -ForegroundColor Green
    } else {
        Write-Host "✗ Erro ao executar npm install (código: $($npmProcess.ExitCode))" -ForegroundColor Red
        
        # Tentar método alternativo usando cmd
        Write-Host "Tentando método alternativo..." -ForegroundColor Yellow
        $cmdProcess = Start-Process -FilePath "cmd" -ArgumentList "/c", "npm install" -WorkingDirectory $scriptDir -Wait -PassThru -NoNewWindow
        
        if ($cmdProcess.ExitCode -eq 0) {
            Write-Host "✓ npm install executado com sucesso (método alternativo)!" -ForegroundColor Green
        } else {
            Write-Host "✗ Erro ao executar npm install (método alternativo também falhou)" -ForegroundColor Red
            exit 1
        }
    }
} catch {
    Write-Host "✗ Erro ao executar npm install: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "Tentando executar diretamente..." -ForegroundColor Yellow
    
    # Última tentativa: executar diretamente
    try {
        & npm install
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✓ npm install executado com sucesso (execução direta)!" -ForegroundColor Green
        } else {
            Write-Host "✗ Falha na execução direta também" -ForegroundColor Red
            exit 1
        }
    } catch {
        Write-Host "✗ Todas as tentativas falharam" -ForegroundColor Red
        exit 1
    }
}

Write-Host "=== PROBLEMA RESOLVIDO ===" -ForegroundColor Green
Write-Host "Agora você pode executar os comandos npm normalmente!" -ForegroundColor Cyan
Write-Host "Para executar o projeto, use: npm run dev" -ForegroundColor Cyan
