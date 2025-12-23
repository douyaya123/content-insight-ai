export interface AnalysisResult {
  keywords: string[];
  estimated_views: number;
  estimated_comments: number;
  author_info: {
    name: string;
    authority: string;
  };
  content_quality: string;
}

export class AIContentAnalyzer {
  constructor(
    private deepseekKey: string | undefined,
    private doubaoKey: string | undefined
  ) {}

  async analyze(content: string): Promise<AnalysisResult> {
    // 如果没有配置 API 密钥，使用模拟数据
    if (!this.deepseekKey && !this.doubaoKey) {
      return this.getMockAnalysis(content);
    }

    try {
      // 优先使用 DeepSeek
      if (this.deepseekKey) {
        return await this.useDeepSeek(content);
      }
    } catch (error) {
      console.log('DeepSeek 失败，切换到豆包:', error);
    }

    // 备用：使用豆包
    if (this.doubaoKey) {
      try {
        return await this.useDoubao(content);
      } catch (error) {
        console.log('豆包也失败，使用模拟数据:', error);
        return this.getMockAnalysis(content);
      }
    }

    return this.getMockAnalysis(content);
  }

  private async useDeepSeek(content: string): Promise<AnalysisResult> {
    const prompt = `分析以下文章内容，返回JSON格式：
{
  "keywords": ["关键词1", "关键词2", ...],
  "estimated_views": 数字,
  "estimated_comments": 数字,
  "author_info": {
    "name": "作者名",
    "authority": "权威度评分"
  },
  "content_quality": "内容质量评分"
}

文章内容：${content.substring(0, 3000)}`;

    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.deepseekKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`DeepSeek API error: ${response.statusText}`);
    }

    const data = await response.json();
    const content_text = data.choices?.[0]?.message?.content || '{}';
    
    try {
      return JSON.parse(content_text);
    } catch {
      // 如果返回的不是 JSON，尝试提取 JSON
      const jsonMatch = content_text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error('无法解析 AI 返回的数据');
    }
  }

  private async useDoubao(content: string): Promise<AnalysisResult> {
    // 豆包 API 实现（需要根据实际 API 文档调整）
    // 这里提供一个基础框架
    const prompt = `分析以下文章内容，返回JSON格式：
{
  "keywords": ["关键词1", "关键词2", ...],
  "estimated_views": 数字,
  "estimated_comments": 数字,
  "author_info": {
    "name": "作者名",
    "authority": "权威度评分"
  },
  "content_quality": "内容质量评分"
}

文章内容：${content.substring(0, 3000)}`;

    // TODO: 实现豆包 API 调用
    // 参考：https://www.volcengine.com/docs/82379
    throw new Error('豆包 API 暂未实现');
  }

  private getMockAnalysis(content: string): AnalysisResult {
    // 简单的关键词提取（基于常见词）
    const commonWords = ['AI', '技术', '分析', '内容', '平台', '智能', '数据', '用户'];
    const keywords = commonWords
      .filter((word) => content.includes(word))
      .slice(0, 5);

    // 如果没有匹配到关键词，使用默认值
    if (keywords.length === 0) {
      keywords.push('内容分析', '智能分析');
    }

    return {
      keywords,
      estimated_views: Math.floor(Math.random() * 10000) + 1000,
      estimated_comments: Math.floor(Math.random() * 1000) + 50,
      author_info: {
        name: '模拟作者',
        authority: '高',
      },
      content_quality: '优秀',
    };
  }
}

