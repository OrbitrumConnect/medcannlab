# Fix encoding and install dependencies
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$Host.UI.RawUI.OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host "Fixing encoding and installing dependencies..." -ForegroundColor Green

# Navigate to the correct directory
$projectPath = "C:\Users\phpg6\OneDrive\Área de Trabalho\noaesperanza-appC-da69be43f98b9b50a87acad29638f7f95e326da8"

try {
    Set-Location $projectPath
    Write-Host "Successfully navigated to project directory" -ForegroundColor Green
} catch {
    Write-Host "Error navigating to directory: $_" -ForegroundColor Red
    exit 1
}

# Check if package.json exists
if (-not (Test-Path "package.json")) {
    Write-Host "Error: package.json not found. Please check the directory path." -ForegroundColor Red
    exit 1
}

Write-Host "Found package.json. Installing dependencies..." -ForegroundColor Yellow

# Install dependencies
try {
    npm install
    if ($LASTEXITCODE -ne 0) {
        throw "npm install failed"
    }
    Write-Host "Dependencies installed successfully!" -ForegroundColor Green
} catch {
    Write-Host "Error installing dependencies: $_" -ForegroundColor Red
    exit 1
}

Write-Host "Starting development server..." -ForegroundColor Yellow
npm run dev