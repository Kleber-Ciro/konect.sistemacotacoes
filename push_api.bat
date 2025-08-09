@echo off
setlocal enabledelayedexpansion

REM === CONFIGURE SEU REPO AQUI (já deixei o seu padrão) ===
set REPO=https://github.com/Kleber-Ciro/konect.sistemacotacoes.git

echo:
echo === Verificando Git ===
where git >nul 2>nul
if errorlevel 1 (
  echo [ERRO] Git nao encontrado. Instale o Git por aqui: https://git-scm.com/downloads
  echo Depois rode este arquivo novamente.
  pause
  exit /b 1
)

echo:
echo === Pasta atual ===
cd
echo.

REM === Cria .gitignore basico de Node/Nest ===
if not exist ".gitignore" (
  echo # Node >> .gitignore
  echo node_modules/>> .gitignore
  echo .env>> .gitignore
  echo dist/>> .gitignore
  echo coverage/>> .gitignore
  echo .DS_Store>> .gitignore
  echo *.log>> .gitignore
)

REM === Inicializa git (se ainda nao houver) ===
if not exist ".git" (
  echo:
  echo === Iniciando repositorio Git ===
  git init
)

REM === Config padrao (só se ainda nao estiverem definidas globalmente) ===
for /f "tokens=*" %%A in ('git config --get user.name 2^>nul') do set GUN=%%A
for /f "tokens=*" %%A in ('git config --get user.email 2^>nul') do set GEM=%%A
if "%GUN%"=="" git config user.name "Kleber Ciro"
if "%GEM%"=="" git config user.email "kleberciro.bauru@gmail.com"

REM === Define remote origin (ou atualiza) ===
git remote -v | findstr /i "origin" >nul
if errorlevel 1 (
  git remote add origin %REPO%
) else (
  git remote set-url origin %REPO%
)

echo:
echo === Adicionando arquivos ===
git add .

echo:
echo === Criando commit ===
git commit -m "API: primeiro commit (upload via script)"

echo:
echo === Definindo branch main e enviando ===
git branch -M main
git push -u origin main

echo:
echo === Concluido! Verifique no GitHub: %REPO%
pause
