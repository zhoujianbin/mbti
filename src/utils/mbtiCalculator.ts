import type { Question, Answer, Scores, MBTIType } from '../types';

/**
 * 计算MBTI得分
 */
export function calculateScores(questions: Question[], answers: Answer[]): Scores {
  const scores: Scores = {
    E: 0, I: 0,
    S: 0, N: 0,
    T: 0, F: 0,
    J: 0, P: 0,
  };

  answers.forEach((answer) => {
    const question = questions.find(q => q.id === answer.questionId);
    if (!question) return;

    const { dimension, weightA, weightB } = question;
    const weight = answer.answer === 'A' ? weightA : weightB;

    switch (dimension) {
      case 'EI':
        if (answer.answer === 'A') {
          scores.E += weight;
        } else {
          scores.I += weight;
        }
        break;
      case 'SN':
        if (answer.answer === 'A') {
          scores.S += weight;
        } else {
          scores.N += weight;
        }
        break;
      case 'TF':
        if (answer.answer === 'A') {
          scores.T += weight;
        } else {
          scores.F += weight;
        }
        break;
      case 'JP':
        if (answer.answer === 'A') {
          scores.J += weight;
        } else {
          scores.P += weight;
        }
        break;
    }
  });

  return scores;
}

/**
 * 根据得分确定MBTI类型
 */
export function determineMBTIType(scores: Scores): MBTIType {
  const ei = scores.E >= scores.I ? 'E' : 'I';
  const sn = scores.S >= scores.N ? 'S' : 'N';
  const tf = scores.T >= scores.F ? 'T' : 'F';
  const jp = scores.J >= scores.P ? 'J' : 'P';

  return `${ei}${sn}${tf}${jp}` as MBTIType;
}

/**
 * 计算答题行为数据
 */
export function calculateBehavior(answers: Answer[]): {
  avgTime: number;
  modifyCount: number;
  totalTime: number;
} {
  if (answers.length === 0) {
    return { avgTime: 0, modifyCount: 0, totalTime: 0 };
  }

  // 计算每个问题的答题时间
  const questionTimes: { [key: number]: number[] } = {};
  answers.forEach((answer) => {
    if (!questionTimes[answer.questionId]) {
      questionTimes[answer.questionId] = [];
    }
    questionTimes[answer.questionId].push(answer.timestamp);
  });

  // 计算修改次数（同一题目多次回答）
  let modifyCount = 0;
  Object.values(questionTimes).forEach((times) => {
    if (times.length > 1) {
      modifyCount += times.length - 1;
    }
  });

  // 计算总时间和平均时间
  const sortedAnswers = [...answers].sort((a, b) => a.timestamp - b.timestamp);
  const totalTime = sortedAnswers.length > 1
    ? (sortedAnswers[sortedAnswers.length - 1].timestamp - sortedAnswers[0].timestamp) / 1000
    : 0;
  const avgTime = answers.length > 0 ? totalTime / answers.length : 0;

  return {
    avgTime: Math.round(avgTime * 10) / 10,
    modifyCount,
    totalTime: Math.round(totalTime),
  };
}

/**
 * 生成答题行为分析文本
 */
export function generateBehaviorAnalysis(behavior: {
  avgTime: number;
  modifyCount: number;
  totalTime: number;
}): string {
  const insights: string[] = [];

  // 答题速度分析
  if (behavior.avgTime < 3) {
    insights.push('您的答题速度较快，说明您对自己的选择很自信，对自己的性格特征有清晰的认识。');
  } else if (behavior.avgTime > 10) {
    insights.push('您答题时思考深入，说明您对自我认知很谨慎，愿意花时间认真思考每个问题。');
  } else {
    insights.push('您的答题节奏适中，既认真思考又不会过度纠结，体现了良好的自我认知能力。');
  }

  // 修改次数分析
  if (behavior.modifyCount === 0) {
    insights.push('您没有修改过答案，说明您对自己的选择非常确定，对自己的性格特征有明确的认识。');
  } else if (behavior.modifyCount > 5) {
    insights.push(`您修改了${behavior.modifyCount}次答案，说明您对自我认知很谨慎，愿意反复思考以确保答案的准确性。`);
  } else {
    insights.push(`您进行了${behavior.modifyCount}次修改，说明您在认真思考后做出了更准确的选择。`);
  }

  // 总时间分析
  const minutes = Math.floor(behavior.totalTime / 60);
  if (minutes < 5) {
    insights.push('您快速完成了测试，说明您对自己的性格特征有清晰的认识。');
  } else if (minutes > 15) {
    insights.push('您花费了较多时间完成测试，体现了您对自我探索的认真态度。');
  }

  return insights.join(' ');
}

