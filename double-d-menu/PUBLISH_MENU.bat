@echo off
echo ==============================================
echo DOUBLE D APARTMENTS - PUBLISHING TO WEB
echo ==============================================
echo.

echo 1. Preparing files and high-quality images...
if not exist public mkdir public
move "*.jpg" public\ >nul 2>&1
move "*.mp4" public\ >nul 2>&1
if exist menu_images.zip (
    powershell -Command "Expand-Archive -Path 'menu_images.zip' -DestinationPath 'public/menu_images' -Force"
)

echo.
echo 2. Installing dependencies...
call npm install --legacy-peer-deps

echo.
echo 3. Fixing DNS to reach Vercel...
netsh interface ip set dns name="Wi-Fi" source=static address=8.8.8.8 >nul 2>&1
netsh interface ip set dns name="Ethernet" source=static address=8.8.8.8 >nul 2>&1
netsh interface ip add dns name="Wi-Fi" addr=8.8.4.4 index=2 >nul 2>&1
netsh interface ip add dns name="Ethernet" addr=8.8.4.4 index=2 >nul 2>&1
call ipconfig /flushdns

echo.
echo 4. Publishing securely to Vercel...
set NODE_OPTIONS=--dns-result-order=ipv4first
call npx --yes vercel@33.7.0 --prod --token=vcp_8ntvXYScpdhVVtHdQqRjJGlSZzg3saMx9uLbaHu0zsMp7eBzCT15OtNZ --yes

echo.
echo ==============================================
echo PUBLISHING COMPLETE!
echo Look at the lines above to find your exact live link (it will look like: 
echo Production: https://some-url.vercel.app )
echo Copy that link and try it on your phone!
echo ==============================================
pause
