#!/bin/bash

# 云服务器部署脚本
# 使用方法: ./deploy.sh [服务器IP] [用户名] [密钥文件路径]

SERVER_IP=${1:-"YOUR_SERVER_IP"}
USER=${2:-"root"}
KEY_PATH=${3:-"~/.ssh/id_rsa"}

echo "开始部署到云服务器 $SERVER_IP..."

# 1. 本地构建
echo "正在构建项目..."
npm run build

# 2. 创建远程目录
echo "创建远程目录..."
ssh -i $KEY_PATH $USER@$SERVER_IP "mkdir -p /var/www/virtual-stylist"

# 3. 上传构建文件
echo "上传构建文件..."
scp -i $KEY_PATH -r dist/* $USER@$SERVER_IP:/var/www/virtual-stylist/

# 4. 设置权限
echo "设置文件权限..."
ssh -i $KEY_PATH $USER@$SERVER_IP "chown -R www-data:www-data /var/www/virtual-stylist && chmod -R 755 /var/www/virtual-stylist"

# 5. 重启Nginx
echo "重启Nginx..."
ssh -i $KEY_PATH $USER@$SERVER_IP "systemctl reload nginx"

echo "部署完成！"
echo "请确保已在服务器上配置好Nginx并设置了正确的环境变量"