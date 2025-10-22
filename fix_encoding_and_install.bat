@echo off
chcp 65001 >nul
echo Fixing encoding and installing dependencies...

REM Navigate to the correct directory
cd /d "C:\Users\phpg6\OneDrive\Área de Trabalho\noaesperanza-appC-da69be43f98b9b50a87acad29638f7f95e326da8"

REM Check if we're in the right directory
if not exist "package.json" (
    echo Error: package.json not found. Please check the directory path.
    pause
    exit /b 1
)

echo Found package.json. Installing dependencies...
npm install

if %errorlevel% neq 0 (
    echo Error installing dependencies.
    pause
    exit /b 1
)

echo Dependencies installed successfully!
echo Starting development server...
npm run dev

pause