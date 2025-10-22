@echo off
chcp 65001 >nul
echo === INSTALANDO DEPENDENCIAS ===
echo.

REM Verificar se package.json existe
if not exist "package.json" (
    echo ERRO: package.json nao encontrado!
    echo Certifique-se de que este arquivo esta no diretorio correto.
    pause
    exit /b 1
)

echo package.json encontrado!
echo.

REM Verificar se node_modules existe
if exist "node_modules" (
    echo node_modules ja existe
) else (
    echo node_modules nao existe, sera criado
)

echo.
echo Executando npm install...
echo.

REM Executar npm install
npm install

if %errorlevel% equ 0 (
    echo.
    echo === INSTALACAO CONCLUIDA COM SUCESSO ===
    echo.
    echo Para executar o projeto, use: npm run dev
) else (
    echo.
    echo === ERRO NA INSTALACAO ===
    echo Verifique sua conexao com a internet e tente novamente.
)

echo.
pause
