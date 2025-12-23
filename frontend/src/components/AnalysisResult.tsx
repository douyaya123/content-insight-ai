import { AnalysisResult as AnalysisResultType } from '../utils/api';

interface AnalysisResultProps {
  data: AnalysisResultType;
}

export default function AnalysisResult({ data }: AnalysisResultProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-md">
      <h2 className="text-2xl font-bold mb-6">分析结果</h2>

      <div className="space-y-6">
        {/* 关键词 */}
        <div>
          <h3 className="text-lg font-semibold mb-2">关键词</h3>
          <div className="flex flex-wrap gap-2">
            {data.keywords.map((keyword, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>

        {/* 数据统计 */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-gray-600 text-sm mb-1">预估阅读量</p>
            <p className="text-2xl font-bold">{data.estimated_views.toLocaleString()}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-gray-600 text-sm mb-1">预估评论数</p>
            <p className="text-2xl font-bold">{data.estimated_comments.toLocaleString()}</p>
          </div>
        </div>

        {/* 作者信息 */}
        <div>
          <h3 className="text-lg font-semibold mb-2">作者信息</h3>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="mb-1">
              <span className="font-medium">作者名：</span>
              {data.author_info.name}
            </p>
            <p>
              <span className="font-medium">权威度：</span>
              {data.author_info.authority}
            </p>
          </div>
        </div>

        {/* 内容质量 */}
        <div>
          <h3 className="text-lg font-semibold mb-2">内容质量</h3>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-lg">{data.content_quality}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

