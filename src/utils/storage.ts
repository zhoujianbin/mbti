import type { TestResult, HistoryRecord } from '../types';

const STORAGE_KEY_RESULTS = 'mbti_test_results';
const STORAGE_KEY_HISTORY = 'mbti_test_history';
const STORAGE_KEY_PROGRESS = 'mbti_test_progress';

/**
 * 保存测试结果
 */
export function saveTestResult(result: TestResult): void {
  const results = getTestResults();
  results.push(result);
  localStorage.setItem(STORAGE_KEY_RESULTS, JSON.stringify(results));
  
  // 更新历史记录
  updateHistory(result);
}

/**
 * 获取所有测试结果
 */
export function getTestResults(): TestResult[] {
  const data = localStorage.getItem(STORAGE_KEY_RESULTS);
  return data ? JSON.parse(data) : [];
}

/**
 * 获取单个测试结果
 */
export function getTestResult(id: string): TestResult | null {
  const results = getTestResults();
  return results.find(r => r.id === id) || null;
}

/**
 * 更新历史记录
 */
function updateHistory(result: TestResult): void {
  const history = getHistory();
  const record: HistoryRecord = {
    id: result.id,
    type: result.type,
    mode: result.mode,
    timestamp: result.timestamp,
  };
  
  // 添加到开头
  history.unshift(record);
  
  // 只保留最近50条
  if (history.length > 50) {
    history.splice(50);
  }
  
  localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history));
}

/**
 * 获取历史记录
 */
export function getHistory(): HistoryRecord[] {
  const data = localStorage.getItem(STORAGE_KEY_HISTORY);
  return data ? JSON.parse(data) : [];
}

/**
 * 删除历史记录
 */
export function deleteHistoryRecord(id: string): void {
  const history = getHistory();
  const filtered = history.filter(h => h.id !== id);
  localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(filtered));
  
  // 同时删除对应的测试结果
  const results = getTestResults();
  const filteredResults = results.filter(r => r.id !== id);
  localStorage.setItem(STORAGE_KEY_RESULTS, JSON.stringify(filteredResults));
}

/**
 * 保存答题进度
 */
export function saveProgress(data: {
  mode: 'simple' | 'full';
  currentQuestion: number;
  answers: Array<{ questionId: number; answer: 'A' | 'B'; timestamp: number }>;
}): void {
  localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(data));
}

/**
 * 获取答题进度
 */
export function getProgress(): {
  mode: 'simple' | 'full';
  currentQuestion: number;
  answers: Array<{ questionId: number; answer: 'A' | 'B'; timestamp: number }>;
} | null {
  const data = localStorage.getItem(STORAGE_KEY_PROGRESS);
  return data ? JSON.parse(data) : null;
}

/**
 * 清除答题进度
 */
export function clearProgress(): void {
  localStorage.removeItem(STORAGE_KEY_PROGRESS);
}

