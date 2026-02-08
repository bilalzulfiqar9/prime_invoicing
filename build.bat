@echo off
echo ========================================
echo Prime Offerten Rechnungen - Build Script
echo ========================================
echo.

echo [1/3] Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo OK - Node.js is installed
echo.

echo [2/3] Checking Yarn installation...
yarn --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Yarn is not installed!
    echo Installing Yarn...
    npm install -g yarn
    if errorlevel 1 (
        echo ERROR: Failed to install Yarn
        pause
        exit /b 1
    )
)
echo OK - Yarn is installed
echo.

echo [3/3] Building application...
echo This will take 3-5 minutes...
echo.

echo Installing dependencies...
call yarn install
if errorlevel 1 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo Building executable...
call yarn electron-pack
if errorlevel 1 (
    echo ERROR: Build failed
    pause
    exit /b 1
)

echo.
echo ========================================
echo BUILD COMPLETED SUCCESSFULLY!
echo ========================================
echo.
echo Your .exe file is ready at:
echo %CD%\dist\Prime Offerten Rechnungen Setup 0.1.0.exe
echo.
echo You can now:
echo 1. Install the app by running the .exe
echo 2. Upload to GitHub Releases
echo 3. Share with users
echo.
pause
