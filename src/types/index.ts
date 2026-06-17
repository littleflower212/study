export type Stage = 'elementary' | 'middle' | 'high';

export type TaskType =
  | 'alphabet'
  | 'word'
  | 'sentence'
  | 'song'
  | 'review'
  | 'pinyin'
  | 'pinyin-review'
  | 'math'
  | 'math-review';

export type Subject = 'english' | 'pinyin' | 'math';

export type PinyinCategory = 'initial' | 'final' | 'whole';

export type MathCategory =
  | 'number'
  | 'counting'
  | 'compare'
  | 'addition'
  | 'subtraction'
  | 'sequence'
  | 'missing'
  | 'word'
  | 'shape';

export type MathQuestionType =
  | 'recognize'
  | 'count'
  | 'compare'
  | 'compare3'
  | 'add'
  | 'subtract'
  | 'shape'
  | 'sequence'
  | 'missing'
  | 'word';

export interface MathQuestionData {
  number?: number;
  countEmoji?: string;
  countTarget?: number;
  left?: number;
  right?: number;
  third?: number;
  compareOp?: '>' | '<' | '=';
  a?: number;
  b?: number;
  operator?: '+' | '-';
  missingPos?: 'left' | 'right' | 'result';
  sequence?: number[];
  story?: string;
  answer?: number | string;
  options?: (number | string)[];
  shape?: string;
  shapeName?: string;
  shapeSymbol?: string;
  hideEmojiVisual?: boolean;
}

export interface MathLesson {
  id: string;
  category: MathCategory;
  title: string;
  emoji: string;
  description: string;
  questionType: MathQuestionType;
  data: MathQuestionData;
}

export interface Letter {
  id: string;
  letter: string;
  letterName: string;
  phonetic: string;
  soundTip: string;
  exampleWord: string;
  exampleEmoji: string;
  exampleMeaning: string;
}

export interface PinyinItem {
  id: string;
  symbol: string;
  category: PinyinCategory;
  mnemonic: string;
  exampleWord: string;
  exampleEmoji: string;
  examplePinyin: string;
  blendInitial?: string;
  blendFinal?: string;
  blendResult?: string;
  blendWord?: string;
  blendEmoji?: string;
}

export interface Word {
  id: string;
  word: string;
  phonetic: string;
  meaning: string;
  example: string;
  exampleCn: string;
  grade: number;
  stage: Stage;
  emoji: string;
}

export interface Sentence {
  id: string;
  en: string;
  cn: string;
  grade: number;
  stage: Stage;
}

export interface Song {
  id: string;
  title: string;
  titleCn: string;
  emoji: string;
  lines: { en: string; cn: string }[];
  grade: number;
}

export interface DailyTaskItem {
  id: string;
  type: TaskType;
  subject: Subject;
  letter?: Letter;
  word?: Word;
  sentence?: Sentence;
  song?: Song;
  pinyin?: PinyinItem;
  math?: MathLesson;
  completed: boolean;
}

export interface DailyTask {
  date: string;
  dayIndex: number;
  phase: 'alphabet' | 'foundation' | 'regular';
  phaseLabel: string;
  items: DailyTaskItem[];
  completed: boolean;
}

export interface UserProgress {
  childName: string;
  startDate: string;
  currentGrade: number;
  streak: number;
  lastStudyDate: string;
  learnedLetterIds: string[];
  learnedWordIds: string[];
  learnedSongIds: string[];
  learnedPinyinIds: string[];
  learnedMathIds: string[];
  completedTaskDates: string[];
  totalStars: number;
  /** 今日已完成的任务项 id（按日期重置） */
  completedTodayDate: string;
  completedTodayItemIds: string[];
  /** 已开启每日宝箱的日期 */
  openedChestDates: string[];
  /** 小游戏累计得分次数 */
  gameWins: number;
}

export type GameMode = 'english' | 'pinyin' | 'mixed';

export interface GameOption {
  id: string;
  label: string;
  emoji: string;
}

export interface GameQuestion {
  id: string;
  subject: 'english' | 'pinyin';
  promptLabel: string;
  options: GameOption[];
  answerId: string;
}

export interface GradeInfo {
  grade: number;
  stage: Stage;
  label: string;
  wordCount: number;
  sentenceCount: number;
  wordsPerDay: number;
  reviewPerDay: number;
}

export const STAGE_LABELS: Record<Stage, string> = {
  elementary: '小学',
  middle: '初中',
  high: '高中',
};

export const GRADE_CONFIG: GradeInfo[] = [
  { grade: 1, stage: 'elementary', label: '一年级', wordCount: 80, sentenceCount: 20, wordsPerDay: 2, reviewPerDay: 3 },
  { grade: 2, stage: 'elementary', label: '二年级', wordCount: 120, sentenceCount: 30, wordsPerDay: 2, reviewPerDay: 4 },
  { grade: 3, stage: 'elementary', label: '三年级', wordCount: 150, sentenceCount: 40, wordsPerDay: 3, reviewPerDay: 5 },
  { grade: 4, stage: 'elementary', label: '四年级', wordCount: 180, sentenceCount: 50, wordsPerDay: 3, reviewPerDay: 5 },
  { grade: 5, stage: 'elementary', label: '五年级', wordCount: 200, sentenceCount: 60, wordsPerDay: 4, reviewPerDay: 6 },
  { grade: 6, stage: 'elementary', label: '六年级', wordCount: 220, sentenceCount: 70, wordsPerDay: 4, reviewPerDay: 6 },
  { grade: 7, stage: 'middle', label: '七年级', wordCount: 400, sentenceCount: 80, wordsPerDay: 5, reviewPerDay: 8 },
  { grade: 8, stage: 'middle', label: '八年级', wordCount: 450, sentenceCount: 90, wordsPerDay: 6, reviewPerDay: 10 },
  { grade: 9, stage: 'middle', label: '九年级', wordCount: 500, sentenceCount: 100, wordsPerDay: 6, reviewPerDay: 10 },
  { grade: 10, stage: 'high', label: '高一', wordCount: 600, sentenceCount: 120, wordsPerDay: 8, reviewPerDay: 12 },
  { grade: 11, stage: 'high', label: '高二', wordCount: 700, sentenceCount: 140, wordsPerDay: 8, reviewPerDay: 12 },
  { grade: 12, stage: 'high', label: '高三', wordCount: 800, sentenceCount: 160, wordsPerDay: 10, reviewPerDay: 15 },
];
