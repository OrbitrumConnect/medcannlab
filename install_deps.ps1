# Script simples para instalar dependências
# Resolve problemas de encoding de caracteres especiais

# Configurar encoding UTF-8
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host "=== INSTALANDO DEPENDENCIAS ===" -ForegroundColor Green

# Obter diretório atual
$currentDir = Get-Location
Write-Host "Diretório atual: $currentDir" -ForegroundColor Yellow

# Verificar se package.json existe
if (Test-Path "package.json") {
    Write-Host "✓ package.json encontrado" -ForegroundColor Green
} else {
    Write-Host "✗ package.json não encontrado!" -ForegroundColor Red
    Write-Host "Certifique-se de estar no diretório correto do projeto." -ForegroundColor Yellow
    Read-Host "Pressione Enter para sair"
    exit 1
}

# Limpar cache npm se necessário
Write-Host "Limpando cache npm..." -ForegroundColor Yellow
try {
    npm cache clean --force
    Write-Host "✓ Cache limpo" -ForegroundColor Green
} catch {
    Write-Host "⚠ Aviso: Não foi possível limpar o cache" -ForegroundColor Yellow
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
                Read-Host "Pressione Enter para sair"
                exit 1
            }
        }
    }
} catch {
    Write-Host "✗ Erro ao executar npm install: $($_.Exception.Message)" -ForegroundColor Red
    Read-Host "Pressione Enter para sair"
    exit 1
}

Write-Host "=== INSTALAÇÃO CONCLUÍDA ===" -ForegroundColor Green
Write-Host "Para executar o projeto, use: npm run dev" -ForegroundColor Cyan
Read-Host "Pressione Enter para sair"
