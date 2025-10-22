# Script para executar o projeto automaticamente
# Resolve o problema de diretório e inicia o servidor

Write-Host "🔍 Verificando diretório atual..." -ForegroundColor Yellow
$currentDir = Get-Location
Write-Host "Diretório atual: $currentDir" -ForegroundColor Cyan

# Verificar se package.json existe
if (Test-Path "package.json") {
    Write-Host "✅ package.json encontrado!" -ForegroundColor Green
    
    # Verificar se node_modules existe
    if (-not (Test-Path "node_modules")) {
        Write-Host "📦 Instalando dependências..." -ForegroundColor Yellow
        npm install
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ Dependências instaladas com sucesso!" -ForegroundColor Green
        } else {
            Write-Host "❌ Erro ao instalar dependências" -ForegroundColor Red
            exit 1
        }
    } else {
        Write-Host "✅ node_modules já existe" -ForegroundColor Green
    }
    
    # Iniciar o servidor de desenvolvimento
    Write-Host "🚀 Iniciando servidor de desenvolvimento..." -ForegroundColor Yellow
    npm run dev
} else {
    Write-Host "❌ package.json não encontrado no diretório atual" -ForegroundColor Red
    Write-Host "📁 Conteúdo do diretório:" -ForegroundColor Yellow
    Get-ChildItem | Format-Table Name, Mode, LastWriteTime
    
    # Tentar encontrar o diretório correto
    Write-Host "🔍 Procurando por package.json..." -ForegroundColor Yellow
    $packageJson = Get-ChildItem -Path "C:\Users\phpg6\OneDrive" -Name "package.json" -Recurse -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($packageJson) {
        $packageDir = Split-Path $packageJson.DirectoryName
        Write-Host "✅ package.json encontrado em: $packageDir" -ForegroundColor Green
        Write-Host "📁 Navegando para o diretório correto..." -ForegroundColor Yellow
        Set-Location $packageDir
        Write-Host "🚀 Iniciando servidor de desenvolvimento..." -ForegroundColor Yellow
        npm run dev
    } else {
        Write-Host "❌ package.json não encontrado em nenhum lugar" -ForegroundColor Red
        Write-Host "💡 Certifique-se de que está no diretório correto do projeto" -ForegroundColor Yellow
    }
}
