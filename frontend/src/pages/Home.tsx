import { useState } from 'react';
import { analyzeContent } from '../utils/api';
import { useAnalysisStore } from '../stores/analysisStore';
import AnalysisResult from '../components/AnalysisResult';

export default function Home() {
  const [url, setUrl] = useState('');
  const { result, loading, error, setResult, setLoading, setError } =
    useAnalysisStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const data = await analyzeContent(url);
      setResult(data);
    } catch (err: any) {
      setError(err.response?.data?.error || '分析失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6 text-center">AI内容分析平台</h1>
      <p className="text-gray-600 text-center mb-8">
        输入小红书或微信公众号文章链接，获取智能分析结果
      </p>

      <form onSubmit={handleSubmit} className="space-y-4 mb-8">
        <div className="flex gap-2">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="输入小红书或微信公众号链接"
            className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? '分析中...' : '开始分析'}
          </button>
        </div>
      </form>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {result && <AnalysisResult data={result} />}
    </div>
  );
}

