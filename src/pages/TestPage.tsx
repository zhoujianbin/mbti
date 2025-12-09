import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { getQuestions } from '../data/questions';
import { calculateScores, determineMBTIType, calculateBehavior } from '../utils/mbtiCalculator';
import { saveTestResult, saveProgress, clearProgress } from '../utils/storage';
import type { TestMode, Answer } from '../types';

export default function TestPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const mode = (location.state?.mode as TestMode) || 'simple';
  
  const questions = getQuestions(mode);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);

  // 恢复进度
  useEffect(() => {
    const progress = localStorage.getItem('mbti_test_progress');
    if (progress) {
      try {
        const data = JSON.parse(progress);
        if (data.mode === mode) {
          setAnswers(data.answers || []);
          setCurrentIndex(data.currentQuestion || 0);
        }
      } catch (e) {
        console.error('Failed to restore progress', e);
      }
    }
  }, [mode]);

  // 保存进度
  useEffect(() => {
    if (answers.length > 0) {
      saveProgress({
        mode,
        currentQuestion: currentIndex,
        answers,
      });
    }
  }, [answers, currentIndex, mode]);

  const currentQuestion = questions[currentIndex];
  const currentAnswer = answers.find(a => a.questionId === currentQuestion.id);

  const handleAnswer = (answer: 'A' | 'B') => {
    const newAnswer: Answer = {
      questionId: currentQuestion.id,
      answer,
      timestamp: Date.now(),
    };

    // 如果已有答案，替换它（算作修改）
    const filteredAnswers = answers.filter(a => a.questionId !== currentQuestion.id);
    setAnswers([...filteredAnswers, newAnswer]);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSubmit = () => {
    if (answers.length !== questions.length) {
      alert('请完成所有题目');
      return;
    }

    // 计算得分
    const scores = calculateScores(questions, answers);
    const type = determineMBTIType(scores);
    const behavior = calculateBehavior(answers);

    // 保存结果
    const result = {
      id: Date.now().toString(),
      type,
      mode,
      scores,
      behavior,
      answers,
      timestamp: Date.now(),
    };

    saveTestResult(result);
    clearProgress();

    // 跳转到结果页
    navigate(`/result/${result.id}`);
  };

  const progress = ((currentIndex + 1) / questions.length) * 100;
  const dimensionLabels: Record<string, string> = {
    EI: 'E/I (外向/内向)',
    SN: 'S/N (感觉/直觉)',
    TF: 'T/F (思考/情感)',
    JP: 'J/P (判断/感知)',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* 顶部信息 */}
        <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                {mode === 'simple' ? '简单模式' : '完整模式'}
              </h2>
              <p className="text-sm text-gray-500">
                题目 {currentIndex + 1} / {questions.length}
              </p>
            </div>
            <div className="text-sm text-gray-500">
              {dimensionLabels[currentQuestion.dimension]}
            </div>
          </div>
          
          {/* 进度条 */}
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-primary-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* 题目卡片 */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <h3 className="text-2xl font-semibold text-gray-800 mb-8 text-center">
            {currentQuestion.question}
          </h3>

          {/* 选项 */}
          <div className="space-y-4">
            <button
              onClick={() => handleAnswer('A')}
              className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                currentAnswer?.answer === 'A'
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center">
                <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center ${
                  currentAnswer?.answer === 'A'
                    ? 'border-primary-500 bg-primary-500'
                    : 'border-gray-300'
                }`}>
                  {currentAnswer?.answer === 'A' && (
                    <div className="w-3 h-3 bg-white rounded-full" />
                  )}
                </div>
                <span className="text-lg">{currentQuestion.optionA}</span>
              </div>
            </button>

            <button
              onClick={() => handleAnswer('B')}
              className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                currentAnswer?.answer === 'B'
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center">
                <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center ${
                  currentAnswer?.answer === 'B'
                    ? 'border-primary-500 bg-primary-500'
                    : 'border-gray-300'
                }`}>
                  {currentAnswer?.answer === 'B' && (
                    <div className="w-3 h-3 bg-white rounded-full" />
                  )}
                </div>
                <span className="text-lg">{currentQuestion.optionB}</span>
              </div>
            </button>
          </div>
        </div>

        {/* 导航按钮 */}
        <div className="flex justify-between">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              currentIndex === 0
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-gray-600 text-white hover:bg-gray-700'
            }`}
          >
            上一题
          </button>

          <button
            onClick={handleNext}
            disabled={!currentAnswer}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              !currentAnswer
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-primary-600 text-white hover:bg-primary-700'
            }`}
          >
            {currentIndex === questions.length - 1 ? '提交答案' : '下一题'}
          </button>
        </div>
      </div>
    </div>
  );
}

