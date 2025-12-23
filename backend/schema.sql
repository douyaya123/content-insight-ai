-- 分析历史表
CREATE TABLE IF NOT EXISTS analysis_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  url TEXT NOT NULL,
  keywords TEXT,
  estimated_views INTEGER,
  estimated_comments INTEGER,
  author_info TEXT,
  content_quality TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 索引
CREATE INDEX IF NOT EXISTS idx_url ON analysis_history(url);
CREATE INDEX IF NOT EXISTS idx_created_at ON analysis_history(created_at);

