import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { AIContentAnalyzer } from './ai/analyzer';
import { fetchArticleContent } from './utils/fetcher';

type Env = {
  DB: D1Database;
  CACHE: KVNamespace;
  DEEPSEEK_API_KEY?: string;
  DOUBAO_API_KEY?: string;
};

const app = new Hono<{ Bindings: Env }>();

// 中间件
app.use('*', cors());
app.use('*', async (c, next) => {
  console.log(`${c.req.method} ${c.req.url}`);
  await next();
});

// 路由
app.get('/', (c) => {
  return c.json({
    message: 'ContentInsight AI API',
    version: '1.0.0',
  });
});

app.get('/health', (c) => {
  return c.json({ status: 'ok' });
});

// 分析内容
app.post('/api/analyze', async (c) => {
  try {
    const { url } = await c.req.json();

    if (!url || typeof url !== 'string') {
      return c.json({ error: '无效的 URL' }, 400);
    }

    // 1. 验证 URL 格式
    try {
      new URL(url);
    } catch {
      return c.json({ error: '无效的 URL 格式' }, 400);
    }

    // 2. 检查缓存
    const cacheKey = `analysis:${url}`;
    const cached = await c.env.CACHE.get(cacheKey);
    if (cached) {
      return c.json(JSON.parse(cached));
    }

    // 3. 获取文章内容
    const content = await fetchArticleContent(url);

    // 4. 使用 AI 分析
    const analyzer = new AIContentAnalyzer(
      c.env.DEEPSEEK_API_KEY,
      c.env.DOUBAO_API_KEY
    );
    const analysis = await analyzer.analyze(content);

    // 5. 保存到数据库
    await saveAnalysis(c.env.DB, {
      url,
      ...analysis,
    });

    // 6. 缓存结果（24小时）
    await c.env.CACHE.put(cacheKey, JSON.stringify(analysis), {
      expirationTtl: 86400,
    });

    return c.json(analysis);
  } catch (error: any) {
    console.error('分析失败:', error);
    return c.json({ error: error.message || '分析失败' }, 500);
  }
});

// 获取历史记录
app.get('/api/history', async (c) => {
  try {
    const limit = parseInt(c.req.query('limit') || '20');
    const offset = parseInt(c.req.query('offset') || '0');

    const { results } = await c.env.DB.prepare(
      'SELECT * FROM analysis_history ORDER BY created_at DESC LIMIT ? OFFSET ?'
    )
      .bind(limit, offset)
      .all();

    // 解析 JSON 字段
    const history = results.map((row: any) => ({
      ...row,
      keywords: row.keywords ? JSON.parse(row.keywords) : [],
      author_info: row.author_info ? JSON.parse(row.author_info) : {},
    }));

    return c.json(history);
  } catch (error: any) {
    console.error('获取历史记录失败:', error);
    return c.json({ error: error.message || '获取历史记录失败' }, 500);
  }
});

// 保存分析结果到数据库
async function saveAnalysis(
  db: D1Database,
  data: {
    url: string;
    keywords: string[];
    estimated_views: number;
    estimated_comments: number;
    author_info: { name: string; authority: string };
    content_quality: string;
  }
) {
  await db
    .prepare(
      `INSERT INTO analysis_history 
       (url, keywords, estimated_views, estimated_comments, author_info, content_quality)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .bind(
      data.url,
      JSON.stringify(data.keywords),
      data.estimated_views,
      data.estimated_comments,
      JSON.stringify(data.author_info),
      data.content_quality
    )
    .run();
}

export default app;

