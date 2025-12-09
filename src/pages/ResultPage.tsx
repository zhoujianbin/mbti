import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTestResult } from '../utils/storage';
import { generateBehaviorAnalysis } from '../utils/mbtiCalculator';
import { getInterpretation as getInterpretationData } from '../data/interpretations';
import type { TestResult, InterpretationMode } from '../types';

export default function ResultPage() {
  const { resultId } = useParams<{ resultId: string }>();
  const navigate = useNavigate();
  const [result, setResult] = useState<TestResult | null>(null);
  const [interpretationMode, setInterpretationMode] = useState<InterpretationMode>('detailed');

  useEffect(() => {
    if (resultId) {
      const testResult = getTestResult(resultId);
      if (testResult) {
        setResult(testResult);
      } else {
        navigate('/');
      }
    }
  }, [resultId, navigate]);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500">加载中...</div>
      </div>
    );
  }

  const interpretation = getInterpretationData(result.type);
  const behaviorAnalysis = generateBehaviorAnalysis(result.behavior);

  // 计算维度得分百分比
  const dimensionScores = {
    EI: { 
      E: result.scores.E, 
      I: result.scores.I, 
      label: 'E/I (外向/内向)',
      firstKey: 'E',
      secondKey: 'I'
    },
    SN: { 
      S: result.scores.S, 
      N: result.scores.N, 
      label: 'S/N (感觉/直觉)',
      firstKey: 'S',
      secondKey: 'N'
    },
    TF: { 
      T: result.scores.T, 
      F: result.scores.F, 
      label: 'T/F (思考/情感)',
      firstKey: 'T',
      secondKey: 'F'
    },
    JP: { 
      J: result.scores.J, 
      P: result.scores.P, 
      label: 'J/P (判断/感知)',
      firstKey: 'J',
      secondKey: 'P'
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 核心信息卡片 */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6 text-center">
          <div className="text-6xl font-bold text-primary-600 mb-4">{result.type}</div>
          <div className="text-3xl font-semibold text-gray-800 mb-6">{interpretation.name}</div>
          
          {/* 解读模式切换 */}
          <div className="flex justify-center gap-4 mb-6">
            <button
              onClick={() => setInterpretationMode('simple')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                interpretationMode === 'simple'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
            >
              简化版解读
            </button>
            <button
              onClick={() => setInterpretationMode('detailed')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                interpretationMode === 'detailed'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
            >
              详细版解读
            </button>
          </div>
        </div>

        {/* 四个维度得分 */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">四个维度得分</h3>
          <div className="space-y-6">
            {Object.entries(dimensionScores).map(([key, scores]) => {
              const firstValue = Number(scores[scores.firstKey as keyof typeof scores]);
              const secondValue = Number(scores[scores.secondKey as keyof typeof scores]);
              const total = firstValue + secondValue;
              const firstPercent = total > 0 ? (firstValue / total) * 100 : 50;
              
              return (
                <div key={key}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-700">{scores.label}</span>
                    <span className="text-sm text-gray-500">
                      {scores.firstKey}: {firstValue} | {scores.secondKey}: {secondValue}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 relative">
                    <div
                      className="bg-primary-600 h-4 rounded-full transition-all"
                      style={{ width: `${firstPercent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 解读内容 */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">性格解读</h3>
          <div className="prose max-w-none">
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {interpretationMode === 'simple' ? interpretation.simple : interpretation.detailed}
            </p>
          </div>
        </div>

        {/* 四个维度详细解读 */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">四个维度详细解读</h3>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">E/I (外向/内向)</h4>
              <p className="text-gray-700">{interpretation.dimensions.EI}</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">S/N (感觉/直觉)</h4>
              <p className="text-gray-700">{interpretation.dimensions.SN}</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">T/F (思考/情感)</h4>
              <p className="text-gray-700">{interpretation.dimensions.TF}</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">J/P (判断/感知)</h4>
              <p className="text-gray-700">{interpretation.dimensions.JP}</p>
            </div>
          </div>
        </div>

        {/* 优势与劣势 */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-green-50 rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">性格优势</h3>
            <ul className="space-y-2">
              {interpretation.strengths.map((strength, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span className="text-gray-700">{strength}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-orange-50 rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">性格劣势</h3>
            <ul className="space-y-2">
              {interpretation.weaknesses.map((weakness, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-orange-500 mr-2">⚠</span>
                  <span className="text-gray-700">{weakness}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 职业发展建议 */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">职业发展建议</h3>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">适合的职业领域</h4>
              <div className="flex flex-wrap gap-2">
                {interpretation.careers.fields.map((field, index) => (
                  <span key={index} className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                    {field}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">推荐的具体职业</h4>
              <div className="flex flex-wrap gap-2">
                {interpretation.careers.jobs.map((job, index) => (
                  <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                    {job}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">职业建议</h4>
              <p className="text-gray-700">{interpretation.careers.advice}</p>
            </div>
          </div>
        </div>

        {/* 人际关系建议 */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">人际关系建议</h3>
          <p className="text-gray-700 leading-relaxed">{interpretation.relationships}</p>
        </div>

        {/* 生活建议 */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">生活建议</h3>
          <p className="text-gray-700 leading-relaxed">{interpretation.lifestyle}</p>
        </div>

        {/* 答题行为分析 */}
        <div className="bg-purple-50 rounded-lg shadow-lg p-6 mb-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">答题行为分析</h3>
          <div className="space-y-2 mb-4">
            <p className="text-sm text-gray-600">
              平均答题时间：<span className="font-semibold">{result.behavior.avgTime}秒</span>
            </p>
            <p className="text-sm text-gray-600">
              修改次数：<span className="font-semibold">{result.behavior.modifyCount}次</span>
            </p>
            <p className="text-sm text-gray-600">
              总答题时间：<span className="font-semibold">{Math.floor(result.behavior.totalTime / 60)}分{result.behavior.totalTime % 60}秒</span>
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed">{behaviorAnalysis}</p>
        </div>

        {/* 测试可靠性说明 */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-6">
          <h3 className="text-lg font-bold text-yellow-800 mb-2">测试说明</h3>
          <p className="text-sm text-yellow-700 leading-relaxed">
            本测试结果仅供参考，不能完全代表您的性格特征。人的性格是复杂的，可能受到多种因素影响。
            建议您间隔一段时间后重新测试，以获得更全面的了解。如果您对结果有疑问，建议咨询专业的心理咨询师。
          </p>
        </div>

        {/* 操作按钮 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-all"
          >
            重新测试
          </button>
          <button
            onClick={() => navigate('/history')}
            className="px-6 py-3 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition-all"
          >
            查看历史记录
          </button>
        </div>
      </div>
    </div>
  );
}

