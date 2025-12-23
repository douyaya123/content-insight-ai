import { Context } from 'hono';
import { AIContentAnalyzer } from '../ai/analyzer';
import { fetchArticleContent } from '../utils/fetcher';

export async function handleAnalyze(c: Context) {
  try {
    const { url } = await c.req.json();

    if (!url || typeof url !== 'string') {
      return c.json({ error: '无效的 URL' }, 400);
    }

    // 验证 URL 格式
    try {
      new URL(url);
    } catch {
      return c.json({ error: '无效的 URL 格式' }, 400);
    }

    // 检查缓存
    const cacheKey = `analysis:${url}`;
    const cached = await c.env.CACHE.get(cacheKey);
    if (cached) {
      return c.json(JSON.parse(cached));
    }

    // 获取文章内容
    const content = await fetchArticleContent(url);

    // 使用 AI 分析
    const analyzer = new AIContentAnalyzer(
      c.env.DEEPSEEK_API_KEY,
      c.env.DOUBAO_API_KEY
    );
    const analysis = await analyzer.analyze(content);

    // 保存到数据库
    await saveAnalysis(c.env.DB, {
      url,
      ...analysis,
    });

    // 缓存结果（24小时）
    await c.env.CACHE.put(cacheKey, JSON.stringify(analysis), {
      expirationTtl: 86400,
    });

    return c.json(analysis);
  } catch (error: any) {
    console.error('分析失败:', error);
    return c.json({ error: error.message || '分析失败' }, 500);
  }
}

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

