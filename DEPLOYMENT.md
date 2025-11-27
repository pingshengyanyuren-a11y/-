# 南京城市游攻略平台 - 部署说明

## 部署平台选择

我们选择Vercel作为部署平台，因为Vercel是一个适合部署Node.js应用的平台，它提供了自动部署、CDN加速、SSL证书等功能，而且对个人用户免费。

## 部署步骤

### 1. 创建GitHub仓库

1. 登录GitHub账号
2. 点击右上角的"+"号，选择"New repository"
3. 填写仓库名称，例如"nanjing-travel-guide"
4. 选择仓库类型（公开或私有）
5. 点击"Create repository"

### 2. 上传代码到GitHub

1. 打开终端，进入项目目录
2. 初始化git仓库：`git init`
3. 添加远程仓库：`git remote add origin https://github.com/your-username/nanjing-travel-guide.git`
4. 添加所有文件：`git add .`
5. 提交代码：`git commit -m "Initial commit"`
6. 推送到远程仓库：`git push -u origin main`

### 3. 配置Vercel自动部署

1. 登录Vercel账号
2. 点击"New Project"
3. 选择"Import Git Repository"
4. 选择刚才创建的GitHub仓库
5. 点击"Import"
6. 配置项目设置：
   - Project Name: nanjing-travel-guide
   - Framework Preset: Other
   - Build Command: `npm install && npm run build`（如果没有build脚本，可以留空）
   - Output Directory: （留空）
   - Root Directory: （留空）
7. 点击"Deploy"

### 4. 测试线上访问

1. 部署完成后，Vercel会生成一个域名，例如`nanjing-travel-guide.vercel.app`
2. 打开浏览器，访问这个域名
3. 测试网站的所有功能，确保正常工作

## 自定义域名配置

如果您有自己的域名，可以按照以下步骤配置：

1. 在Vercel项目的"Settings"页面，点击"Domains"
2. 输入您的域名，例如`www.nanjing-travel-guide.com`
3. 点击"Add"
4. 按照Vercel的提示，在您的域名注册商处添加DNS记录
5. 等待DNS记录生效（通常需要几分钟到几小时）
6. 访问您的自定义域名，测试网站是否正常工作

## 部署注意事项

1. 确保`package.json`文件中的`main`字段指向正确的入口文件（server.js）
2. 确保`package.json`文件中包含`scripts`字段，至少包含`start`脚本
3. 如果您的应用需要环境变量，可以在Vercel项目的"Settings"页面，点击"Environment Variables"添加
4. 定期更新依赖，确保应用的安全性和性能
5. 监控应用的运行状态，及时处理错误

## 本地开发与部署

### 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm start
```

### 部署到Vercel

```bash
# 安装Vercel CLI
npm install -g vercel

# 登录Vercel
vercel login

# 部署到Vercel
vercel

# 部署到生产环境
vercel --prod
```

## 常见问题

### 1. 部署失败

- 检查`package.json`文件是否正确配置
- 检查依赖是否正确安装
- 检查代码是否有语法错误
- 查看Vercel的部署日志，找出具体错误原因

### 2. 网站无法访问

- 检查域名是否正确配置
- 检查DNS记录是否生效
- 查看Vercel的访问日志，找出具体错误原因

### 3. 功能异常

- 检查API端点是否正确配置
- 检查数据库连接是否正常
- 查看应用的运行日志，找出具体错误原因

## 技术支持

如果您在部署过程中遇到问题，可以通过以下方式获取技术支持：

- Vercel官方文档：https://vercel.com/docs
- GitHub官方文档：https://docs.github.com
- 联系项目开发者：contact@jinlingnote.com

## 预期成果

- 一个功能完整的南京城市游攻略平台
- 支持景点搜索、筛选和详情查看
- 支持智能行程规划
- 集成了四个智能体
- 部署在线上，可正常访问
- 提供了完整的文档和支持