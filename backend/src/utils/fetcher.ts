/**
 * 获取文章内容
 * 支持小红书和微信公众号链接
 */
export async function fetchArticleContent(url: string): Promise<string> {
  try {
    // 验证 URL 格式
    if (!isValidUrl(url)) {
      throw new Error('无效的 URL');
    }

    // 检查 URL 类型
    if (url.includes('xiaohongshu.com') || url.includes('xhslink.com')) {
      return await fetchXiaohongshuContent(url);
    } else if (url.includes('mp.weixin.qq.com')) {
      return await fetchWeixinContent(url);
    } else {
      throw new Error('不支持的平台，目前仅支持小红书和微信公众号');
    }
  } catch (error) {
    console.error('获取文章内容失败:', error);
    throw error;
  }
}

function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

async function fetchXiaohongshuContent(url: string): Promise<string> {
  // TODO: 实现小红书内容抓取
  // 注意：小红书有反爬虫机制，可能需要使用代理或特殊方法
  const response = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    },
  });

  if (!response.ok) {
    throw new Error(`获取小红书内容失败: ${response.statusText}`);
  }

  const html = await response.text();
  // 简单的 HTML 解析（实际项目中应使用更完善的解析库）
  // 这里返回模拟内容
  return '这是一篇小红书文章的内容...';
}

async function fetchWeixinContent(url: string): Promise<string> {
  // TODO: 实现微信公众号内容抓取
  const response = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    },
  });

  if (!response.ok) {
    throw new Error(`获取微信公众号内容失败: ${response.statusText}`);
  }

  const html = await response.text();
  // 简单的 HTML 解析
  return '这是一篇微信公众号文章的内容...';
}

