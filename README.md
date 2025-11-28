# 南京城市游攻略平台

## 项目概述

南京城市游攻略平台是一个基于HTML5、Tailwind CSS和JavaScript开发的旅游信息网站，旨在为用户提供简洁、可靠的南京旅游景点信息，避免传统旅游平台的信息过载问题。

## 技术栈

### 前端
- HTML5
- Tailwind CSS
- JavaScript (原生)

### 后端
- Node.js
- Express

### 数据存储
- JSON文件 (当前)
- MongoDB (未来扩展)

### API风格
- RESTful规范

## 目录结构

```
project/
├─ css/                 # 样式文件
│  ├─ notes-styles.css  # 笔记样式
│  └─ styles.css        # 主样式
├─ data/                # 数据文件
│  └─ attractions.json  # 景点数据
├─ images/              # 图片资源
├─ js/                  # JavaScript文件
│  └─ scripts.js        # 主脚本
├─ .trae/               # Trae配置
│  └─ rules/            # 规则文件
├─ attraction-detail.html  # 景点详情页
├─ index.html           # 主页面
├─ package.json         # 项目配置
├─ server.js            # Express服务器
└─ README.md            # 项目文档
```

## 功能模块

### 1. 景点展示
- 景点列表展示
- 景点详情查看
- 景点分类筛选
- 景点搜索功能

### 2. 智能推荐
- 根据用户兴趣标签推荐景点
- 基于地理位置的推荐
- 基于用户行为的推荐

### 3. 行程规划
- 根据用户输入的天数、预算、兴趣标签生成行程
- 支持自定义行程规划
- 优化行程路线，减少交通时间
- 生成详细的行程安排，包括景点、餐饮、交通等

### 4. 智能体系统

#### 4.1 数据采集智能体
- 负责从网络采集南京景点信息
- 支持从小红书、携程、同程等平台采集数据
- 自动提取景点名称、图片、简介、开放时间、门票价格等信息
- 数据格式化为统一的JSON格式

#### 4.2 内容审核智能体
- 负责审核采集到的景点信息
- 检查信息的真实性、准确性、完整性
- 过滤虚假信息和夸大其词的内容
- 确保信息符合内容规范

#### 4.3 智能推荐智能体
- 根据用户兴趣标签推荐景点
- 支持基于地理位置的推荐
- 支持基于用户行为的推荐
- 推荐结果排序算法：相关性、热度、好评度

#### 4.4 行程规划智能体
- 根据用户输入的天数、预算、兴趣标签生成行程
- 支持自定义行程规划
- 优化行程路线，减少交通时间
- 生成详细的行程安排，包括景点、餐饮、交通等

## API接口定义

### 1. 获取所有景点
- **URL**: `/api/v1/attractions`
- **Method**: `GET`
- **Response**: 
  ```json
  {
    "code": 200,
    "data": {
      "attractions": [/* 景点列表 */]
    },
    "msg": "success"
  }
  ```

### 2. 获取单个景点详情
- **URL**: `/api/v1/attractions/:id`
- **Method**: `GET`
- **Response**: 
  ```json
  {
    "code": 200,
    "data": {/* 景点详情 */},
    "msg": "success"
  }
  ```

### 3. 搜索景点
- **URL**: `/api/v1/search`
- **Method**: `POST`
- **Request Body**: 
  ```json
  {
    "keyword": "搜索关键词"
  }
  ```
- **Response**: 
  ```json
  {
    "code": 200,
    "data": {
      "results": [/* 搜索结果 */]
    },
    "msg": "success"
  }
  ```

### 4. 智能推荐
- **URL**: `/api/v1/agent/recommendation`
- **Method**: `POST`
- **Request Body**: 
  ```json
  {
    "interests": ["兴趣标签1", "兴趣标签2"],
    "limit": 8
  }
  ```
- **Response**: 
  ```json
  {
    "code": 200,
    "data": {
      "recommendations": [/* 推荐景点列表 */]
    },
    "msg": "success"
  }
  ```

### 5. 行程规划
- **URL**: `/api/v1/agent/trip-planning`
- **Method**: `POST`
- **Request Body**: 
  ```json
  {
    "days": 2,
    "budget": "medium",
    "interests": ["history", "nature"],
    "special_needs": ""
  }
  ```
- **Response**: 
  ```json
  {
    "code": 200,
    "data": {/* 行程规划结果 */},
    "msg": "success"
  }
  ```

## 安装和运行

### 1. 安装依赖

```bash
npm install
```

### 2. 启动服务器

```bash
npm start
```

### 3. 访问网站

打开浏览器，访问以下地址：

```
http://localhost:3000/index.html
```

## 开发说明

### 1. 前端开发
- 使用HTML5语义化标签
- 使用Tailwind CSS进行样式设计
- 使用原生JavaScript进行交互逻辑开发

### 2. 后端开发
- 使用Express框架构建RESTful API
- 使用JSON文件存储数据
- 支持跨域请求

### 3. 智能体开发
- 登录Trae IDE
- 点击左侧导航栏的"智能体"按钮
- 点击"创建智能体"按钮
- 填写智能体信息：名称、描述、类型
- 配置智能体参数：规则、工具、模型
- 保存智能体
- 测试智能体功能

## 部署说明

### 1. 静态网站部署
- GitHub Pages
- Vercel
- Netlify

### 2. 动态网站部署
- 阿里云
- 腾讯云
- AWS

### 3. 域名要求
- 简洁、易记、符合品牌定位

### 4. SSL证书
- 必须使用HTTPS协议

## 维护说明

### 1. 定期更新景点信息，确保信息的准确性
### 2. 定期备份数据，防止数据丢失
### 3. 定期检查网站性能，优化网站速度
### 4. 定期修复bug，提高网站稳定性

## 安全说明

### 1. 防止XSS攻击，过滤用户输入
### 2. 防止CSRF攻击，使用CSRF令牌
### 3. 保护用户隐私，不泄露用户个人信息
### 4. 定期更新依赖库，修复安全漏洞

## 未来扩展

### 1. 功能扩展
- 添加用户系统，支持用户登录、注册、收藏景点
- 添加评论系统，支持用户评论景点
- 添加评分系统，支持用户评分景点
- 添加分享功能，支持用户分享景点和行程

### 2. 技术扩展
- 添加后端服务，支持动态数据更新
- 添加数据库，支持数据持久化
- 添加API接口，支持第三方应用接入
- 添加缓存机制，提高网站性能

## 许可证

ISC
