import { useEffect } from 'react';
import { getHistory } from '../utils/api';
import { useAnalysisStore } from '../stores/analysisStore';

export default function History() {
  const { history, setHistory, loading, setLoading } = useAnalysisStore();

  useEffect(() => {
    const fetchHistory = async () => {
      setLoading(true);
      try {
        const data = await getHistory();
        setHistory(data);
      } catch (error) {
        console.error('获取历史记录失败:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [setHistory, setLoading]);

  if (loading) {
    return (
      <div className="container mx-auto p-4 max-w-4xl">
        <p className="text-center">加载中...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">分析历史</h1>

      {history.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p>暂无历史记录</p>
        </div>
      ) : (
        <div className="space-y-4">
          {history.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-gray-200 rounded-lg p-6 shadow-md"
            >
              <div className="mb-4">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline break-all"
                >
                  {item.url}
                </a>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-gray-600 text-sm mb-1">预估阅读量</p>
                  <p className="text-xl font-bold">
                    {item.estimated_views.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm mb-1">预估评论数</p>
                  <p className="text-xl font-bold">
                    {item.estimated_comments.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="text-sm text-gray-500">
                分析时间：{new Date(item.created_at).toLocaleString('zh-CN')}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

