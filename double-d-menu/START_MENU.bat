@echo off
echo ==============================================
echo DOUBLE D APARTMENTS - LUXURY MENU STARTUP
echo ==============================================
echo Setting up images...
if not exist public mkdir public
move "*.jpg" public\ >nul 2>&1
move "*.mp4" public\ >nul 2>&1
if exist menu_images.zip (
    echo Extracting menu images...
    powershell -Command "Expand-Archive -Path 'menu_images.zip' -DestinationPath 'public/menu_images' -Force"
)

echo Installing dependencies, please wait...
call npm install --legacy-peer-deps

echo.
echo Starting the Private Dining App...
start http://localhost:5173
call npm run dev
