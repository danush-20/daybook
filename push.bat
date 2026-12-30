the@echo off
setlocal

cd /d "%~dp0"

set "msg=%~1"
if "%msg%"=="" (
    set /p "msg=Enter commit message: "
)

if "%msg%"=="" (
    echo Commit message cannot be empty. Aborting.
    exit /b 1
)

echo.
echo Staging all changes...
git add -A
if errorlevel 1 (
    echo git add failed.
    exit /b 1
)

echo Committing...
git commit -m "%msg%"
if errorlevel 1 (
    echo git commit failed.
    exit /b 1
)

echo Pushing to GitHub...
git push
if errorlevel 1 (
    echo git push failed.
    exit /b 1
)

echo.
echo Done! Changes pushed to GitHub.
pause
