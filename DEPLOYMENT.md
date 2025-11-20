# 云服务器部署指南

## 前提条件

1. 已有云服务器（推荐使用Ubuntu 20.04或更高版本）
2. 已注册域名（可选）
3. 已有火山引擎API密钥

## 方案一：使用Nginx托管静态文件（推荐）

### 1. 服务器准备

```bash
# 更新系统
sudo apt update && sudo apt upgrade -y

# 安装Nginx
sudo apt install nginx -y

# 启动并设置Nginx开机自启
sudo systemctl start nginx
sudo systemctl enable nginx

# 检查Nginx状态
sudo systemctl status nginx
```

### 2. 配置防火墙

```bash
# 允许HTTP和HTTPS流量
sudo ufw allow 'Nginx Full'
sudo ufw allow ssh
sudo ufw enable
```

### 3. 配置Nginx

```bash
# 创建配置文件
sudo nano /etc/nginx/sites-available/virtual-stylist

# 将nginx.conf中的内容复制到此文件中

# 创建软链接启用配置
sudo ln -s /etc/nginx/sites-available/virtual-stylist /etc/nginx/sites-enabled/

# 删除默认配置（可选）
sudo rm /etc/nginx/sites-enabled/default

# 测试配置
sudo nginx -t

# 重新加载配置
sudo systemctl reload nginx
```

### 4. 部署应用

#### 方法1：使用提供的部署脚本

**在本地Windows上：**
```cmd
deploy.bat YOUR_SERVER_IP root ~/.ssh/id_rsa
```

**在本地Linux/Mac上：**
```bash
chmod +x deploy.sh
./deploy.sh YOUR_SERVER_IP root ~/.ssh/id_rsa
```

#### 方法2：手动部署

1. **本地构建**
   ```bash
   npm run build
   ```

2. **上传文件到服务器**
   ```bash
   scp -r dist/* root@YOUR_SERVER_IP:/var/www/virtual-stylist/
   ```

3. **设置权限**
   ```bash
   ssh root@YOUR_SERVER_IP
   mkdir -p /var/www/virtual-stylist
   chown -R www-data:www-data /var/www/virtual-stylist
   chmod -R 755 /var/www/virtual-stylist
   ```

### 5. 设置环境变量

在服务器上创建环境变量文件：
```bash
sudo nano /var/www/virtual-stylist/.env
```

添加以下内容（替换为您的实际API密钥）：
```
VOLCENGINE_API_KEY=YOUR_ACTUAL_VOLCENGINE_API_KEY
```

### 6. 配置HTTPS（可选但推荐）

#### 使用Let's Encrypt免费证书

```bash
# 安装Certbot
sudo apt install certbot python3-certbot-nginx -y

# 获取并安装证书
sudo certbot --nginx -d your-domain.com

# 设置自动续期
sudo crontab -e
# 添加以下行
0 12 * * * /usr/bin/certbot renew --quiet
```

## 方案二：使用Node.js + Express服务器

### 1. 安装Node.js

```bash
# 使用NodeSource仓库安装最新LTS版本
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs

# 验证安装
node -v
npm -v
```

### 2. 创建简单的Express服务器

在服务器上创建`server.js`文件：
```javascript
const express = require('express');
const path = require('path');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// 设置静态文件目录
app.use(express.static(path.join(__dirname, 'dist')));

// 所有路由都返回index.html（支持React Router）
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
```

### 3. 安装PM2进程管理器

```bash
# 安装PM2
sudo npm install pm2 -g

# 启动应用
pm2 start server.js --name "virtual-stylist"

# 设置开机自启
pm2 startup
pm2 save
```

## 方案三：使用Docker容器化部署

### 1. 安装Docker

```bash
# 安装Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# 安装Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

### 2. 创建Dockerfile

```dockerfile
# 构建阶段
FROM node:18-alpine as builder

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# 生产阶段
FROM nginx:alpine

# 复制自定义Nginx配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 复制构建产物
COPY --from=builder /app/dist /usr/share/nginx/html

# 暴露端口
EXPOSE 80

# 启动Nginx
CMD ["nginx", "-g", "daemon off;"]
```

### 3. 构建和运行容器

```bash
# 构建镜像
docker build -t virtual-stylist .

# 运行容器
docker run -d -p 80:80 --name virtual-stylist virtual-stylist
```

## 监控和维护

### 1. 设置日志轮转

```bash
sudo nano /etc/logrotate.d/virtual-stylist
```

添加以下内容：
```
/var/log/nginx/virtual-stylist.log {
    daily
    missingok
    rotate 52
    compress
    delaycompress
    notifempty
    create 644 www-data www-data
    postrotate
        systemctl reload nginx
    endscript
}
```

### 2. 设置监控（可选）

可以使用以下工具进行监控：
- Uptime Robot（免费）
- Prometheus + Grafana
- 云服务商提供的监控服务

## 故障排除

### 常见问题

1. **502 Bad Gateway**
   - 检查Nginx配置：`sudo nginx -t`
   - 检查Nginx日志：`sudo tail -f /var/log/nginx/error.log`

2. **403 Forbidden**
   - 检查文件权限：`ls -la /var/www/virtual-stylist`
   - 确保www-data用户有访问权限

3. **API调用失败**
   - 检查环境变量是否正确设置
   - 验证API密钥是否有效

## 安全建议

1. 定期更新系统和软件包
2. 使用强密码和SSH密钥认证
3. 启用HTTPS
4. 配置防火墙规则
5. 定期备份数据
6. 监控服务器资源使用情况

## 性能优化

1. 启用Nginx缓存
2. 使用CDN加速静态资源
3. 压缩图片和其他资源
4. 启用HTTP/2
5. 考虑使用负载均衡器（如果流量大）