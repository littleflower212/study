import type { MathLesson } from '../../types';

const EMOJIS = ['🍎', '🌟', '🐱', '🌸', '🎈', '🐶', '🦆', '🍊'];

function pickOptions(correct: number, count = 4, spread = 4): number[] {
  const opts = new Set<number>([correct]);
  let attempts = 0;
  while (opts.size < count && attempts < 50) {
    attempts++;
    const delta = Math.floor(Math.random() * spread) + 1;
    const candidate = Math.random() > 0.5
      ? correct + delta
      : Math.max(0, correct - delta);
    if (candidate !== correct) opts.add(candidate);
  }
  while (opts.size < count) opts.add(correct + opts.size);
  return [...opts].sort(() => Math.random() - 0.5);
}

function numLesson(n: number, emoji: string): MathLesson {
  const spread = n <= 10 ? 4 : 6;
  return {
    id: `math-n${n}`,
    category: 'number',
    title: `认识数字 ${n}`,
    emoji,
    description: `这是数字 ${n}`,
    questionType: 'recognize',
    data: { number: n, answer: n, options: pickOptions(n, 4, spread) },
  };
}

function addLesson(a: number, b: number, i: number, hideVisual = false): MathLesson {
  const sum = a + b;
  return {
    id: `math-add${i}`,
    category: 'addition',
    title: `${a} + ${b} = ?`,
    emoji: '🍎',
    description: hideVisual ? '心算挑战' : '算一算',
    questionType: 'add',
    data: {
      a, b, operator: '+', answer: sum,
      options: pickOptions(sum, 4, sum > 10 ? 5 : 4),
      hideEmojiVisual: hideVisual,
    },
  };
}

function subLesson(a: number, b: number, i: number): MathLesson {
  const ans = a - b;
  return {
    id: `math-sub${i}`,
    category: 'subtraction',
    title: `${a} - ${b} = ?`,
    emoji: '🍎',
    description: ans <= 5 ? '算一算' : '进阶减法',
    questionType: 'subtract',
    data: {
      a, b, operator: '-', answer: ans,
      options: pickOptions(ans, 4, 5),
      hideEmojiVisual: a > 10,
    },
  };
}

function missingLesson(
  a: number, b: number, pos: 'left' | 'right' | 'result', i: number,
): MathLesson {
  const sum = a + b;
  const answer = pos === 'left' ? a : pos === 'right' ? b : sum;
  const title =
    pos === 'left' ? `? + ${b} = ${sum}` :
    pos === 'right' ? `${a} + ? = ${sum}` :
    `${a} + ${b} = ?`;
  return {
    id: `math-mis${i}`,
    category: 'missing',
    title,
    emoji: '❓',
    description: '填未知数',
    questionType: 'missing',
    data: {
      a, b, operator: '+', missingPos: pos, answer,
      options: pickOptions(answer as number, 4, 5),
    },
  };
}

/** 按学习顺序排列（由易到难） */
export const MATH_LESSONS: MathLesson[] = [
  // ── 基础：0-10 ──
  ...([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const).map((n) =>
    numLesson(n, n <= 9 ? `${n}️⃣` : '🔟'),
  ),

  // 数数 1-10
  ...([3, 5, 7, 9, 10] as const).map((n) => ({
    id: `math-c${n}`,
    category: 'counting' as const,
    title: `数一数 ${n} 个`,
    emoji: EMOJIS[n % EMOJIS.length],
    description: '有几个？',
    questionType: 'count' as const,
    data: { countEmoji: EMOJIS[n % EMOJIS.length], countTarget: n, answer: n, options: pickOptions(n) },
  })),

  // 10以内加减（精选）
  addLesson(3, 4, 0), addLesson(5, 5, 1), addLesson(7, 2, 2), addLesson(8, 2, 3),
  subLesson(9, 4, 0), subLesson(10, 3, 1), subLesson(8, 5, 2),

  // ── 进阶：11-20 ──
  ...([11, 12, 13, 14, 15, 16, 17, 18, 19, 20] as const).map((n) =>
    numLesson(n, '🔢'),
  ),

  // 数数 11-20（更多物体）
  ...([12, 15, 18, 20] as const).map((n) => ({
    id: `math-c20-${n}`,
    category: 'counting' as const,
    title: `数一数 ${n} 个`,
    emoji: EMOJIS[n % EMOJIS.length],
    description: '仔细数哦！',
    questionType: 'count' as const,
    data: { countEmoji: EMOJIS[n % EMOJIS.length], countTarget: n, answer: n, options: pickOptions(n, 4, 6) },
  })),

  // 比大小（进阶）
  { id: 'math-cmp6', category: 'compare', title: '比大小', emoji: '⚖️', description: '哪个数更大？', questionType: 'compare', data: { left: 12, right: 18, compareOp: '<', answer: 18, options: [12, 18] } },
  { id: 'math-cmp7', category: 'compare', title: '比大小', emoji: '⚖️', description: '哪个数更大？', questionType: 'compare', data: { left: 15, right: 11, compareOp: '>', answer: 15, options: [15, 11] } },
  { id: 'math-cmp8', category: 'compare', title: '比大小', emoji: '⚖️', description: '哪个数更大？', questionType: 'compare', data: { left: 20, right: 16, compareOp: '>', answer: 20, options: [20, 16] } },
  { id: 'math-cmp9', category: 'compare', title: '选最大的', emoji: '🏆', description: '三个数中哪个最大？', questionType: 'compare3', data: { left: 8, right: 14, third: 11, answer: 14, options: [8, 14, 11] } },
  { id: 'math-cmp10', category: 'compare', title: '选最大的', emoji: '🏆', description: '三个数中哪个最大？', questionType: 'compare3', data: { left: 17, right: 13, third: 19, answer: 19, options: [17, 13, 19] } },
  { id: 'math-cmp11', category: 'compare', title: '选最小的', emoji: '🎯', description: '三个数中哪个最小？', questionType: 'compare3', data: { left: 6, right: 3, third: 9, answer: 3, options: [6, 3, 9] } },

  // 20以内加法（含进位）
  addLesson(9, 6, 10, true), addLesson(8, 7, 11, true), addLesson(9, 8, 12, true),
  addLesson(7, 8, 13, true), addLesson(9, 9, 14, true), addLesson(8, 9, 15, true),
  addLesson(7, 9, 16, true), addLesson(8, 8, 17, true), addLesson(9, 7, 18, true),
  addLesson(6, 9, 19, true), addLesson(10, 5, 20, true), addLesson(12, 6, 21, true),
  addLesson(13, 4, 22, true), addLesson(11, 8, 23, true), addLesson(14, 5, 24, true),

  // 20以内减法
  subLesson(15, 7, 10), subLesson(16, 9, 11), subLesson(18, 9, 12),
  subLesson(17, 8, 13), subLesson(20, 6, 14), subLesson(19, 7, 15),
  subLesson(14, 6, 16), subLesson(13, 5, 17), subLesson(20, 8, 18),
  subLesson(18, 6, 19), subLesson(20, 9, 20),

  // 找规律
  { id: 'math-seq1', category: 'sequence', title: '找规律', emoji: '🔢', description: '下一个数是？', questionType: 'sequence', data: { sequence: [1, 2, 3], answer: 4, options: [4, 5, 6, 7] } },
  { id: 'math-seq2', category: 'sequence', title: '找规律', emoji: '🔢', description: '下一个数是？', questionType: 'sequence', data: { sequence: [2, 4, 6], answer: 8, options: [7, 8, 9, 10] } },
  { id: 'math-seq3', category: 'sequence', title: '找规律', emoji: '🔢', description: '下一个数是？', questionType: 'sequence', data: { sequence: [5, 10, 15], answer: 20, options: [16, 18, 20, 22] } },
  { id: 'math-seq4', category: 'sequence', title: '找规律', emoji: '🔢', description: '下一个数是？', questionType: 'sequence', data: { sequence: [10, 12, 14], answer: 16, options: [15, 16, 17, 18] } },
  { id: 'math-seq5', category: 'sequence', title: '找规律', emoji: '🔢', description: '中间缺了哪个数？', questionType: 'sequence', data: { sequence: [3, 5, 7], answer: 9, options: [8, 9, 10, 11] } },

  // 填未知数
  missingLesson(4, 3, 'result', 0), missingLesson(5, 2, 'right', 1),
  missingLesson(3, 7, 'left', 2), missingLesson(8, 4, 'right', 3),
  missingLesson(6, 5, 'left', 4), missingLesson(9, 6, 'result', 5),
  missingLesson(7, 8, 'right', 6), missingLesson(12, 5, 'left', 7),

  // 应用题
  {
    id: 'math-w1', category: 'word', title: '应用题', emoji: '🍎',
    description: '一共几个？', questionType: 'word',
    data: { story: '小明有 5 个苹果，妈妈又给了 3 个，现在有几个？', a: 5, b: 3, operator: '+', answer: 8, options: pickOptions(8) },
  },
  {
    id: 'math-w2', category: 'word', title: '应用题', emoji: '🍬',
    description: '还剩几个？', questionType: 'word',
    data: { story: '小红有 10 颗糖，吃了 4 颗，还剩几颗？', a: 10, b: 4, operator: '-', answer: 6, options: pickOptions(6) },
  },
  {
    id: 'math-w3', category: 'word', title: '应用题', emoji: '🐦',
    description: '一共几只？', questionType: 'word',
    data: { story: '树上有 7 只鸟，又飞来 6 只，一共有几只？', a: 7, b: 6, operator: '+', answer: 13, options: pickOptions(13, 4, 5) },
  },
  {
    id: 'math-w4', category: 'word', title: '应用题', emoji: '🎈',
    description: '还剩几个？', questionType: 'word',
    data: { story: '买了 15 个气球，破了 7 个，还剩几个？', a: 15, b: 7, operator: '-', answer: 8, options: pickOptions(8, 4, 5) },
  },
  {
    id: 'math-w5', category: 'word', title: '应用题', emoji: '📚',
    description: '一共几本？', questionType: 'word',
    data: { story: '书架上有 8 本书，又放了 9 本，一共几本？', a: 8, b: 9, operator: '+', answer: 17, options: pickOptions(17, 4, 5) },
  },

  // 图形
  { id: 'math-sh1', category: 'shape', title: '认识圆形', emoji: '⭕', description: '这是什么图形？', questionType: 'shape', data: { shape: 'circle', shapeName: '圆形', shapeSymbol: '○', answer: '圆形', options: ['圆形', '正方形', '三角形', '长方形'] } },
  { id: 'math-sh2', category: 'shape', title: '认识正方形', emoji: '🟦', description: '这是什么图形？', questionType: 'shape', data: { shape: 'square', shapeName: '正方形', shapeSymbol: '□', answer: '正方形', options: ['圆形', '正方形', '三角形', '长方形'] } },
  { id: 'math-sh3', category: 'shape', title: '认识三角形', emoji: '🔺', description: '这是什么图形？', questionType: 'shape', data: { shape: 'triangle', shapeName: '三角形', shapeSymbol: '△', answer: '三角形', options: ['圆形', '正方形', '三角形', '长方形'] } },
  { id: 'math-sh4', category: 'shape', title: '认识长方形', emoji: '▭', description: '这是什么图形？', questionType: 'shape', data: { shape: 'rectangle', shapeName: '长方形', shapeSymbol: '▭', answer: '长方形', options: ['圆形', '正方形', '三角形', '长方形'] } },
  { id: 'math-sh5', category: 'shape', title: '图形边数', emoji: '📐', description: '正方形有几条边？', questionType: 'shape', data: { shapeSymbol: '□', answer: 4, options: [3, 4, 5, 6] } },
  { id: 'math-sh6', category: 'shape', title: '图形边数', emoji: '📐', description: '三角形有几条边？', questionType: 'shape', data: { shapeSymbol: '△', answer: 3, options: [3, 4, 5, 6] } },
];

export const MATH_CATEGORY_LABELS = {
  number: '认数字',
  counting: '数一数',
  compare: '比大小',
  addition: '加法',
  subtraction: '减法',
  sequence: '找规律',
  missing: '填未知数',
  word: '应用题',
  shape: '认图形',
} as const;

export function getMathById(id: string): MathLesson | undefined {
  return MATH_LESSONS.find((m) => m.id === id);
}

export function getMathByCategory(category: MathLesson['category']): MathLesson[] {
  return MATH_LESSONS.filter((m) => m.category === category);
}

export const MATH_LEVELS = [
  { label: '基础', range: [0, 25] },
  { label: '进阶', range: [25, 55] },
  { label: '挑战', range: [55, MATH_LESSONS.length] },
] as const;
