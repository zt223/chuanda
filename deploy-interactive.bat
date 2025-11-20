@echo off
REM Windows Interactive Deployment Script (using password)
REM Usage: deploy-interactive.bat [SERVER_IP] [USERNAME]

set SERVER_IP=%1
set USER=%2

if "%SERVER_IP%"=="" (
    echo ERROR: Server IP address is required.
    echo Usage: deploy-interactive.bat [SERVER_IP] [USERNAME]
    goto :eof
)
if "%USER%"=="" set USER=root

echo Starting interactive deployment to server: %SERVER_IP%...
echo You will be prompted to enter the password for user '%USER%'.

echo.
echo [1/5] Building the project...
call npm run build
if %errorlevel% neq 0 (
    echo Build failed. Aborting deployment.
    goto :eof
)

echo.
echo [2/5] Creating remote directory...
ssh %USER%@%SERVER_IP% "mkdir -p /var/www/virtual-stylist"

echo.
echo [3/5] Uploading build files...
scp -r dist\* %USER%@%SERVER_IP%:/var/www/virtual-stylist/

echo.
echo [4/5] Setting file permissions...
ssh %USER%@%SERVER_IP% "chown -R www-data:www-data /var/www/virtual-stylist && chmod -R 755 /var/www/virtual-stylist"

echo.
echo [5/5] Reloading Nginx...
ssh %USER%@%SERVER_IP% "systemctl reload nginx"

echo.
echo Deployment finished successfully!
echo Please ensure Nginx is configured correctly on the server.
pause