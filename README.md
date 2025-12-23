# ContentInsight AI

多平台内容AI分析工具 - 支持小红书和微信公众号文章智能分析

## 核心功能

- 🔗 支持小红书/微信公众号文章链接提交
- 🤖 AI 自动分析文章内容（DeepSeek + 豆包双引擎）
- 📊 返回关键词、阅读量、评论数、作者信息等
- 📝 分析历史记录保存和查看

## 技术栈

### 前端（部署在 Cloudflare Pages）
- **框架**: React + TypeScript + Vite
- **UI库**: Tailwind CSS
- **状态管理**: Zustand
- **HTTP客户端**: Axios

### 后端（部署在 Cloudflare Workers）
- **运行时**: Cloudflare Workers
- **框架**: Hono.js（轻量级，专为边缘计算设计）
- **数据库**: Cloudflare D1 (SQLite)
- **缓存**: Cloudflare KV
- **AI集成**: DeepSeek API + 豆包 API

## 快速开始

### 1. 安装依赖

```bash
# 安装根目录依赖
npm install

# 安装前端依赖
cd frontend && npm install

# 安装后端依赖
cd ../backend && npm install
```

### 2. 配置环境变量

在 `backend` 目录创建 `.dev.vars` 文件（用于本地开发）：

```env
DEEPSEEK_API_KEY=your_deepseek_key_here
DOUBAO_API_KEY=your_doubao_key_here
```

在 `frontend` 目录创建 `.env` 文件：

```env
VITE_API_BASE_URL=http://localhost:8787
```

### 3. 初始化数据库

```bash
cd backend

# 创建 D1 数据库（需要在 Cloudflare 控制台先创建）
wrangler d1 execute content-insight-db --file=./schema.sql --local

# 或使用远程数据库
wrangler d1 execute content-insight-db --file=./schema.sql
```

### 4. 启动开发服务器

```bash
# 在项目根目录
npm run dev

# 或分别启动
npm run dev:frontend  # 前端: http://localhost:5173
npm run dev:backend   # 后端: http://localhost:8787
```

### 5. 构建

```bash
npm run build
```

## 项目结构

```
content-insight-ai/
├── frontend/              # React 前端应用
│   ├── src/
│   │   ├── components/    # 组件
│   │   ├── pages/         # 页面
│   │   ├── hooks/         # 自定义 Hooks
│   │   ├── stores/        # Zustand 状态管理
│   │   └── utils/         # 工具函数
│   ├── index.html
│   ├── vite.config.ts
│   └── package.json
├── backend/               # Hono.js 后端服务
│   ├── src/
│   │   ├── ai/            # AI 分析器
│   │   ├── handlers/      # 请求处理器
│   │   ├── middleware/    # 中间件
│   │   └── utils/         # 工具函数
│   ├── schema.sql         # 数据库表结构
│   ├── wrangler.toml      # Cloudflare Workers 配置
│   └── package.json
├── .github/
│   └── workflows/         # GitHub Actions 工作流
│       ├── deploy-frontend.yml
│       └── deploy-backend.yml
├── .cursorrules           # Cursor IDE 配置
└── README.md
```

## API 密钥获取

### DeepSeek API
1. 访问 [DeepSeek 官网](https://www.deepseek.com/)
2. 注册账号并登录
3. 进入 API 管理页面申请密钥
4. 目前有免费额度可用

### 豆包 API
1. 访问 [火山引擎控制台](https://console.volcengine.com/)
2. 注册账号
3. 开通豆包大模型 API 服务
4. 创建应用并获取密钥

## 部署

### Cloudflare 配置

1. **创建 D1 数据库**
   ```bash
   wrangler d1 create content-insight-db
   ```
   将返回的 `database_id` 填入 `backend/wrangler.toml`

2. **创建 KV 命名空间**
   ```bash
   wrangler kv:namespace create "CACHE"
   ```
   将返回的 `id` 填入 `backend/wrangler.toml`

3. **配置 GitHub Secrets**
   - `CLOUDFLARE_API_TOKEN`: Cloudflare API Token
   - `CLOUDFLARE_ACCOUNT_ID`: Cloudflare Account ID
   - `VITE_API_BASE_URL`: 前端 API 地址（生产环境）

4. **推送代码到 GitHub**
   - 推送到 `main` 分支会自动触发部署
   - 前端部署到 Cloudflare Pages
   - 后端部署到 Cloudflare Workers

## 开发说明

### 代码风格
- 缩进：2 空格
- 引号：单引号
- 分号：使用分号
- 配置在 `.prettierrc` 和 `.eslintrc.cjs` 中

### 测试模式
如果没有配置 API 密钥，系统会自动使用模拟数据，方便开发和测试。

## 许可证

MIT

