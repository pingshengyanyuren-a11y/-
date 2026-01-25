# 阿里云轻量应用服务器部署指南

本指南将指导您如何将“南京城市游攻略平台”部署到阿里云轻量应用服务器（通常为 Ubuntu/CentOS 系统）。

## 1. 准备服务器环境

登录您的阿里云服务器终端（通过 SSH 或阿里云控制台的“远程连接”），执行以下步骤：

### 安装 Node.js
建议使用 NVM (Node Version Manager) 安装，或者直接安装：

**Ubuntu/Debian:**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

**CentOS:**
```bash
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs
```

### 安装 PM2 (进程守护工具)
PM2 可以保证您的网站在后台运行，并在崩溃或重启后自动恢复。
```bash
sudo npm install -g pm2
```

## 2. 上传代码

您可以选择以下两种方式之一：

### 方式 A：通过 Git (推荐)
1. 在服务器上生成 SSH Key 并添加到您的 GitHub/Gitee。
2. 克隆代码：
   ```bash
   git clone <您的代码仓库地址>
   cd 南京行
   ```

### 方式 B：通过 SCP 或 FTP 直接上传
将本地项目文件（排除 `node_modules`）上传到服务器目录（如 `/var/www/nanjing-travel`）。

## 3. 安装依赖与配置

在项目根目录下执行：

```bash
# 安装依赖
npm install

# 创建环境变量文件
cp .env.example .env
```

编辑 `.env` 文件，填入您的 API Key：
```bash
nano .env
# 修改 SILICONFLOW_API_KEY=您的Key
# Ctrl+O 保存，Ctrl+X 退出
```

## 4. 开放防火墙端口

这是最关键的一步，否则无法访问网站：

1. 登录 **阿里云轻量应用服务器控制台**。
2. 点击左侧菜单的 **“防火墙”**。
3. 点击 **“添加规则”**。
4. 协议选择 **TCP**，端口范围填写 **3000**（如果您没改端口的话）。
5. 备注填写“南京行前端访问”，点击确定。

## 5. 启动应用

使用 PM2 启动并管理应用：

```bash
# 启动服务
pm2 start server.js --name nanjing-travel

# 设置开机自启
pm2 save
pm2 startup
```

## 6. 访问网站

现在，您可以通过 `http://您的服务器公网IP:3000/index.html` 访问您的网站了！

---

## 进阶配置：使用 Nginx 绑定域名（可选）

如果您想通过 80 端口（不带端口号）访问或使用域名，建议安装 Nginx 进行反向代理：

1. 安装 Nginx: `sudo apt install nginx`
2. 编辑配置: `sudo nano /etc/nginx/sites-available/default`
3. 修改 `location /` 部分：
   ```nginx
   location / {
       proxy_pass http://localhost:3000;
       proxy_http_version 1.1;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection 'upgrade';
       proxy_set_header Host $host;
       proxy_cache_bypass $http_upgrade;
   }
   ```
4. 重启 Nginx: `sudo systemctl restart nginx`
5. 在阿里云防火墙中开放 **80** 端口。
