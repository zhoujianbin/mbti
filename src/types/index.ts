// 测试模式
export type TestMode = 'simple' | 'full';

// MBTI维度
export type Dimension = 'EI' | 'SN' | 'TF' | 'JP';

// MBTI类型
export type MBTIType = 
  | 'INTJ' | 'INTP' | 'ENTJ' | 'ENTP'
  | 'INFJ' | 'INFP' | 'ENFJ' | 'ENFP'
  | 'ISTJ' | 'ISFJ' | 'ESTJ' | 'ESFJ'
  | 'ISTP' | 'ISFP' | 'ESTP' | 'ESFP';

// 题目
export interface Question {
  id: number;
  question: string;
  dimension: Dimension;
  optionA: string;
  optionB: string;
  weightA: number;  // A选项的权重
  weightB: number;  // B选项的权重
}

// 用户答案
export interface Answer {
  questionId: number;
  answer: 'A' | 'B';
  timestamp: number;  // 答题时间戳
}

// 答题行为数据
export interface BehaviorData {
  avgTime: number;      // 平均答题时间（秒）
  modifyCount: number;  // 修改次数
  totalTime: number;    // 总答题时间（秒）
}

// 得分
export interface Scores {
  E: number;  // 外向得分
  I: number;  // 内向得分
  S: number;  // 感觉得分
  N: number;  // 直觉得分
  T: number;  // 思考得分
  F: number;  // 情感得分
  J: number;  // 判断得分
  P: number;  // 感知得分
}

// 测试结果
export interface TestResult {
  id: string;
  type: MBTIType;
  mode: TestMode;
  scores: Scores;
  behavior: BehaviorData;
  answers: Answer[];
  timestamp: number;
}

// 历史记录
export interface HistoryRecord {
  id: string;
  type: MBTIType;
  mode: TestMode;
  timestamp: number;
}

// 解读模式
export type InterpretationMode = 'simple' | 'detailed';

