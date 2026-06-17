import type { DailyTask, DailyTaskItem, UserProgress } from '../types';
import { ALPHABET } from '../data/alphabet';
import { SONGS } from '../data/songs';
import { getWordsByGrade, getSentencesByGrade } from '../data';
import { ALL_PINYIN, getPinyinById } from '../data/pinyin';
import { MATH_LESSONS, getMathById } from '../data/math';

const ALPHABET_DAYS = Math.ceil(ALPHABET.length / 2);
const FOUNDATION_DAYS = 7;

function formatDate(d: Date): string {
  return d.toISOString().split('T')[0];
}

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function getDayIndex(startDate: string, targetDate: string): number {
  const start = new Date(startDate);
  const target = new Date(targetDate);
  start.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);
  return Math.floor((target.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
}

function getPhase(dayIndex: number): { phase: DailyTask['phase']; label: string } {
  if (dayIndex < ALPHABET_DAYS) {
    return { phase: 'alphabet', label: '启蒙阶段' };
  }
  if (dayIndex < ALPHABET_DAYS + FOUNDATION_DAYS) {
    return { phase: 'foundation', label: '入门阶段' };
  }
  return { phase: 'regular', label: '每日学习' };
}

function addPinyinTasks(items: DailyTaskItem[], dayIndex: number, progress: UserProgress): void {
  const learned = progress.learnedPinyinIds ?? [];
  const newPy = ALL_PINYIN[dayIndex];
  if (newPy) {
    items.push({
      id: `pinyin-${newPy.id}`,
      type: 'pinyin',
      subject: 'pinyin',
      pinyin: newPy,
      completed: learned.includes(newPy.id),
    });
  }
  if (learned.length > 0) {
    const reviewId = learned[dayIndex % learned.length];
    const reviewPy = getPinyinById(reviewId);
    if (reviewPy) {
      items.push({
        id: `pinyin-review-${reviewId}-${dayIndex}`,
        type: 'pinyin-review',
        subject: 'pinyin',
        pinyin: reviewPy,
        completed: false,
      });
    }
  }
}

function addMathTasks(items: DailyTaskItem[], dayIndex: number, progress: UserProgress): void {
  const learned = progress.learnedMathIds ?? [];
  const newLesson = MATH_LESSONS[dayIndex];
  if (newLesson) {
    items.push({
      id: `math-${newLesson.id}`,
      type: 'math',
      subject: 'math',
      math: newLesson,
      completed: learned.includes(newLesson.id),
    });
  }
  if (learned.length > 0) {
    const reviewId = learned[(dayIndex + 3) % learned.length];
    const reviewLesson = getMathById(reviewId);
    if (reviewLesson) {
      items.push({
        id: `math-review-${reviewId}-${dayIndex}`,
        type: 'math-review',
        subject: 'math',
        math: reviewLesson,
        completed: false,
      });
    }
  }
}

export function generateDailyTask(
  startDate: string,
  targetDate: string,
  grade: number,
  progress: UserProgress,
): DailyTask {
  const dayIndex = getDayIndex(startDate, targetDate);
  const { phase, label } = getPhase(dayIndex);
  const items: DailyTaskItem[] = [];

  if (phase === 'alphabet') {
    const startIdx = dayIndex * 2;
    ALPHABET.slice(startIdx, startIdx + 2).forEach((letter) => {
      items.push({
        id: `letter-${letter.id}`,
        type: 'alphabet',
        subject: 'english',
        letter,
        completed: progress.learnedLetterIds.includes(letter.id),
      });
    });
    if (dayIndex === 6) {
      const song = SONGS[0];
      items.push({
        id: `song-${song.id}`,
        type: 'song',
        subject: 'english',
        song,
        completed: progress.learnedSongIds.includes(song.id),
      });
    }
  } else if (phase === 'foundation') {
    const foundationDay = dayIndex - ALPHABET_DAYS;
    const words = getWordsByGrade(grade);
    const word = words[foundationDay];
    if (word) {
      items.push({
        id: `word-${word.id}`,
        type: 'word',
        subject: 'english',
        word,
        completed: progress.learnedWordIds.includes(word.id),
      });
    }
    ALPHABET.slice(
      (foundationDay * 2) % ALPHABET.length,
      ((foundationDay * 2) % ALPHABET.length) + 2,
    ).forEach((letter) => {
      items.push({
        id: `review-letter-${letter.id}`,
        type: 'review',
        subject: 'english',
        letter,
        completed: progress.learnedLetterIds.includes(letter.id),
      });
    });
    const sentences = getSentencesByGrade(grade);
    if (sentences[foundationDay]) {
      items.push({
        id: `sentence-${sentences[foundationDay].id}`,
        type: 'sentence',
        subject: 'english',
        sentence: sentences[foundationDay],
        completed: false,
      });
    }
    if (foundationDay === 2) {
      const song = SONGS[1];
      items.push({
        id: `song-${song.id}`,
        type: 'song',
        subject: 'english',
        song,
        completed: progress.learnedSongIds.includes(song.id),
      });
    }
  } else {
    const regularDay = dayIndex - ALPHABET_DAYS - FOUNDATION_DAYS;
    const words = getWordsByGrade(grade);
    const config = { wordsPerDay: 2, reviewPerDay: 3 };
    const newWordStart = FOUNDATION_DAYS + regularDay * config.wordsPerDay;

    for (let i = 0; i < config.wordsPerDay; i++) {
      const word = words[newWordStart + i];
      if (word) {
        items.push({
          id: `word-${word.id}`,
          type: 'word',
          subject: 'english',
          word,
          completed: progress.learnedWordIds.includes(word.id),
        });
      }
    }

    const learnedWords = progress.learnedWordIds
      .map((id) => words.find((w) => w.id === id))
      .filter(Boolean);
    const reviewCount = Math.min(config.reviewPerDay, learnedWords.length);
    for (let i = 0; i < reviewCount; i++) {
      const idx = (regularDay * config.reviewPerDay + i) % learnedWords.length;
      const word = learnedWords[idx];
      if (word) {
        items.push({
          id: `review-${word.id}-${regularDay}`,
          type: 'review',
          subject: 'english',
          word,
          completed: false,
        });
      }
    }

    const sentences = getSentencesByGrade(grade);
    const sentence = sentences[regularDay % sentences.length];
    if (sentence) {
      items.push({
        id: `sentence-${sentence.id}`,
        type: 'sentence',
        subject: 'english',
        sentence,
        completed: false,
      });
    }

    if (regularDay % 5 === 0) {
      const songIdx = 2 + Math.floor(regularDay / 5) % (SONGS.length - 2);
      const song = SONGS[songIdx];
      if (song) {
        items.push({
          id: `song-${song.id}`,
          type: 'song',
          subject: 'english',
          song,
          completed: progress.learnedSongIds.includes(song.id),
        });
      }
    }
  }

  addPinyinTasks(items, dayIndex, progress);
  addMathTasks(items, dayIndex, progress);

  const allCompleted = items.length > 0 && items.every((i) => i.completed);

  return {
    date: targetDate,
    dayIndex,
    phase,
    phaseLabel: label,
    items,
    completed: allCompleted,
  };
}

export function getTodayTask(progress: UserProgress): DailyTask {
  const today = formatDate(new Date());
  return generateDailyTask(progress.startDate, today, progress.currentGrade, progress);
}

export function getWeekTasks(progress: UserProgress): DailyTask[] {
  const today = new Date();
  const tasks: DailyTask[] = [];
  for (let i = -3; i <= 3; i++) {
    tasks.push(generateDailyTask(progress.startDate, formatDate(addDays(today, i)), progress.currentGrade, progress));
  }
  return tasks;
}

export function getLearningRoadmap(progress: UserProgress): { label: string; done: boolean; current: boolean }[] {
  const dayIndex = getDayIndex(progress.startDate, formatDate(new Date()));
  const pinyinLearned = (progress.learnedPinyinIds ?? []).length;
  const mathLearned = (progress.learnedMathIds ?? []).length;
  return [
    { label: '英语 · 26个字母', done: dayIndex >= ALPHABET_DAYS, current: dayIndex < ALPHABET_DAYS },
    { label: '拼音 · 声母韵母', done: pinyinLearned >= ALL_PINYIN.length, current: pinyinLearned < ALL_PINYIN.length && dayIndex >= 0 },
    { label: '数学 · 认数计算', done: mathLearned >= MATH_LESSONS.length, current: mathLearned < MATH_LESSONS.length },
    { label: '每日三科学习', done: false, current: dayIndex >= ALPHABET_DAYS },
  ];
}
