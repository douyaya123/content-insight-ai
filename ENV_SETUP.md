# 环境变量配置说明

## 后端环境变量

在 `backend` 目录创建 `.dev.vars` 文件（用于本地开发）：

```env
DEEPSEEK_API_KEY=your_deepseek_key_here
DOUBAO_API_KEY=your_doubao_key_here
```

**注意**: `.dev.vars` 文件不会被提交到 Git，请妥善保管你的 API 密钥。

## 前端环境变量

在 `frontend` 目录创建 `.env` 文件：

```env
VITE_API_BASE_URL=http://localhost:8787
```

生产环境需要在 Cloudflare Pages 的环境变量中配置。

## Cloudflare 配置

### GitHub Secrets（用于 CI/CD）

在 GitHub 仓库的 Settings > Secrets and variables > Actions 中添加：

- `CLOUDFLARE_API_TOKEN`: Cloudflare API Token
- `CLOUDFLARE_ACCOUNT_ID`: Cloudflare Account ID
- `VITE_API_BASE_URL`: 前端 API 地址（生产环境，例如：https://your-worker.your-subdomain.workers.dev）

### Wrangler 配置

在 `backend/wrangler.toml` 中配置：

1. **D1 数据库 ID**: 创建数据库后获取
   ```bash
   wrangler d1 create content-insight-db
   ```

2. **KV 命名空间 ID**: 创建 KV 后获取
   ```bash
   wrangler kv:namespace create "CACHE"
   ```

## API 密钥获取

### DeepSeek API
1. 访问 https://www.deepseek.com/
2. 注册并登录
3. 进入 API 管理页面
4. 申请 API 密钥

### 豆包 API
1. 访问 https://console.volcengine.com/
2. 注册账号
3. 开通豆包大模型 API 服务
4. 创建应用并获取密钥

## 测试模式

如果没有配置 API 密钥，系统会自动使用模拟数据，方便开发和测试。

