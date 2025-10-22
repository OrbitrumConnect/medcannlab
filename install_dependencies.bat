@echo off
REM Configurar encoding UTF-8 para caracteres especiais
chcp 65001 >nul 2>&1

echo === INSTALANDO DEPENDENCIAS DO PROJETO ===
echo.

REM Obter o diretório do script
set "SCRIPT_DIR=%~dp0"
echo Diretorio do script: %SCRIPT_DIR%

REM Navegar para o diretório do script
cd /d "%SCRIPT_DIR%"

REM Verificar se package.json existe
if not exist "package.json" (
    echo ERRO: package.json nao encontrado!
    echo Certifique-se de que voce esta no diretorio correto do projeto.
    echo Diretorio atual: %CD%
    pause
    exit /b 1
)

echo ✓ package.json encontrado
echo.

REM Verificar se node_modules existe
if exist "node_modules" (
    echo ✓ node_modules ja existe
) else (
    echo - node_modules nao existe, sera criado
)
echo.

REM Executar npm install
echo Executando npm install...
echo.

REM Tentar npm install com diferentes métodos
echo Tentativa 1: npm install direto
npm install

if %ERRORLEVEL% equ 0 (
    echo.
    echo ✓ npm install executado com sucesso!
    goto :success
) else (
    echo.
    echo ✗ Primeira tentativa falhou (codigo: %ERRORLEVEL%)
    echo.
    echo Tentativa 2: npm install com --force
    npm install --force
    
    if %ERRORLEVEL% equ 0 (
        echo.
        echo ✓ npm install executado com sucesso (com --force)!
        goto :success
    ) else (
        echo.
        echo ✗ Segunda tentativa falhou (codigo: %ERRORLEVEL%)
        echo.
        echo Tentativa 3: npm install com --legacy-peer-deps
        npm install --legacy-peer-deps
        
        if %ERRORLEVEL% equ 0 (
            echo.
            echo ✓ npm install executado com sucesso (com --legacy-peer-deps)!
            goto :success
        ) else (
            echo.
            echo ✗ Todas as tentativas falharam
            echo Codigo de erro final: %ERRORLEVEL%
            goto :error
        )
    )
)

:success
echo.
echo === INSTALACAO CONCLUIDA ===
echo Para executar o projeto, use: npm run dev
goto :end

:error
echo.
echo === ERRO NA INSTALACAO ===
echo Verifique sua conexao com a internet e tente novamente.
echo Se o problema persistir, execute: npm cache clean --force
echo e tente novamente.

:end

echo.
pause
