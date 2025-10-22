@echo off
echo ========================================
echo    EXECUTANDO PROJETO MEDCANLAB30
echo ========================================
echo.

REM Definir caminho do projeto
set "PROJETO_PATH=C:\Users\phpg6\OneDrive\Área de Trabalho\medcannlab30"

echo Caminho do projeto: %PROJETO_PATH%
echo.

REM Verificar se o projeto existe
if not exist "%PROJETO_PATH%" (
    echo ERRO: Projeto nao encontrado!
    pause
    exit /b 1
)

REM Verificar se package.json existe
if not exist "%PROJETO_PATH%\package.json" (
    echo ERRO: package.json nao encontrado!
    pause
    exit /b 1
)

echo Projeto encontrado!
echo.

REM Navegar para o diretorio do projeto
cd /d "%PROJETO_PATH%"

REM Verificar se node_modules existe
if not exist "node_modules" (
    echo Instalando dependencias...
    npm install
    if errorlevel 1 (
        echo ERRO: Falha ao instalar dependencias!
        pause
        exit /b 1
    )
) else (
    echo Dependencias ja instaladas!
)

echo.
echo ========================================
echo    INICIANDO SERVIDOR DE DESENVOLVIMENTO
echo ========================================
echo Servidor sera aberto em: http://localhost:5173
echo Pressione Ctrl+C para parar
echo.

REM Iniciar servidor
npm run dev

pause
