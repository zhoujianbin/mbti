import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { TestMode } from '../types';

export default function WelcomePage() {
  const [selectedMode, setSelectedMode] = useState<TestMode | null>(null);
  const navigate = useNavigate();

  const handleStart = () => {
    if (selectedMode) {
      navigate('/test', { state: { mode: selectedMode } });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* 标题区域 */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">MBTI人格测试</h1>
          <p className="text-xl text-gray-600 mb-2">了解真实的自己</p>
          <p className="text-sm text-gray-500">完全免费 · 无需注册 · 保护隐私</p>
        </div>

        {/* 产品介绍 */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <p className="text-gray-700 text-center leading-relaxed">
            MBTI（迈尔斯-布里格斯类型指标）是一个基于心理学的人格测试工具，
            帮助您了解自己的性格类型，为职业规划、人际关系和个人成长提供参考。
          </p>
        </div>

        {/* 模式选择 */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* 简单模式 */}
          <div
            className={`bg-white rounded-lg shadow-lg p-6 cursor-pointer transition-all ${
              selectedMode === 'simple'
                ? 'ring-4 ring-primary-500 border-2 border-primary-500'
                : 'hover:shadow-xl'
            }`}
            onClick={() => setSelectedMode('simple')}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-gray-800">简单模式</h3>
              {selectedMode === 'simple' && (
                <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
            <div className="space-y-2 text-gray-600">
              <p className="flex items-center">
                <span className="font-semibold mr-2">题目数量：</span>
                28-36题（四个维度均衡）
              </p>
              <p className="flex items-center">
                <span className="font-semibold mr-2">预计时间：</span>
                5-8分钟
              </p>
              <p className="text-sm text-gray-500 mt-4">
                快速了解自己的性格类型，适合时间有限的用户
              </p>
            </div>
          </div>

          {/* 完整模式 */}
          <div
            className={`bg-white rounded-lg shadow-lg p-6 cursor-pointer transition-all ${
              selectedMode === 'full'
                ? 'ring-4 ring-primary-500 border-2 border-primary-500'
                : 'hover:shadow-xl'
            }`}
            onClick={() => setSelectedMode('full')}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-gray-800">完整模式</h3>
              {selectedMode === 'full' && (
                <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
            <div className="space-y-2 text-gray-600">
              <p className="flex items-center">
                <span className="font-semibold mr-2">题目数量：</span>
                93题
              </p>
              <p className="flex items-center">
                <span className="font-semibold mr-2">预计时间：</span>
                10-15分钟
              </p>
              <p className="text-sm text-gray-500 mt-4">
                更全面准确的测试结果，适合想要深入了解的用户
              </p>
            </div>
          </div>
        </div>

        {/* 提示 */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8">
          <p className="text-sm text-yellow-800 text-center">
            ⚠️ 提示：选择模式后，答题过程中不允许切换模式
          </p>
        </div>

        {/* 开始测试按钮 */}
        <div className="text-center">
          <button
            onClick={handleStart}
            disabled={!selectedMode}
            className={`px-8 py-4 rounded-lg text-lg font-semibold transition-all ${
              selectedMode
                ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg hover:shadow-xl transform hover:scale-105'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            开始测试
          </button>
        </div>

        {/* 历史记录链接 */}
        <div className="text-center mt-6">
          <button
            onClick={() => navigate('/history')}
            className="text-primary-600 hover:text-primary-700 underline text-sm"
          >
            查看历史记录
          </button>
        </div>
      </div>
    </div>
  );
}

