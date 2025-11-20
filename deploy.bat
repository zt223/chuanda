@echo off
REM Windows部署脚本
REM 使用方法: deploy.bat [服务器IP] [用户名] [密钥文件路径]

set SERVER_IP=%1
set USER=%2
set KEY_PATH=%3

if "%SERVER_IP%"=="" set SERVER_IP=YOUR_SERVER_IP
if "%USER%"=="" set USER=root
if "%KEY_PATH%"=="" set KEY_PATH=%USERPROFILE%\.ssh\id_rsa

echo 开始部署到云服务器 %SERVER_IP%...

REM 1. 本地构建
echo 正在构建项目...
call npm run build

REM 2. 创建远程目录
echo 创建远程目录...
ssh -i %KEY_PATH% %USER%@%SERVER_IP% "mkdir -p /var/www/virtual-stylist"

REM 3. 上传构建文件
echo 上传构建文件...
scp -i %KEY_PATH% -r dist\* %USER%@%SERVER_IP%:/var/www/virtual-stylist/

REM 4. 设置权限
echo 设置文件权限...
ssh -i %KEY_PATH% %USER%@%SERVER_IP% "chown -R www-data:www-data /var/www/virtual-stylist && chmod -R 755 /var/www/virtual-stylist"

REM 5. 重启Nginx
echo 重启Nginx...
ssh -i %KEY_PATH% %USER%@%SERVER_IP% "systemctl reload nginx"

echo 部署完成！
echo 请确保已在服务器上配置好Nginx并设置了正确的环境变量
pause