import type { GameMode, GameQuestion, GameOption, UserProgress } from '../types';
import { ALPHABET } from '../data/alphabet';
import { ALL_PINYIN } from '../data/pinyin';
import { getWordsByGrade } from '../data';
import { speakWord, speakLetterWord } from './speech';
import { speakPinyinSymbol } from './pinyinSpeech';

const ROUND_SIZE = 5;
const OPTION_COUNT = 4;

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickOptions<T>(
  pool: T[],
  correct: T,
  toOption: (item: T) => GameOption,
  getId: (item: T) => string,
): GameOption[] {
  const others = shuffle(pool.filter((item) => getId(item) !== getId(correct))).slice(0, OPTION_COUNT - 1);
  return shuffle([toOption(correct), ...others.map(toOption)]);
}

function getEnglishPool(progress: UserProgress) {
  const words = getWordsByGrade(progress.currentGrade);
  const learnedWords = words.filter((w) => progress.learnedWordIds.includes(w.id));
  const learnedLetters = ALPHABET.filter((l) => progress.learnedLetterIds.includes(l.id));
  const pool = [...learnedWords, ...learnedLetters];
  if (pool.length >= OPTION_COUNT) return pool;
  return [...words.slice(0, 12), ...ALPHABET.slice(0, 8)];
}

function getPinyinPool(progress: UserProgress) {
  const learned = ALL_PINYIN.filter((p) => progress.learnedPinyinIds.includes(p.id));
  if (learned.length >= OPTION_COUNT) return learned;
  return ALL_PINYIN.slice(0, 16);
}

function makeEnglishQuestion(item: ReturnType<typeof getEnglishPool>[number]): GameQuestion {
  if ('word' in item) {
    const pool = getWordsByGrade(item.grade);
    const options = pickOptions(
      pool,
      item,
      (w) => ({ id: w.id, label: w.meaning, emoji: w.emoji }),
      (w) => w.id,
    );
    return {
      id: `en-${item.id}`,
      subject: 'english',
      promptLabel: '听一听，选出对应的图片',
      options,
      answerId: item.id,
    };
  }

  const pool = ALPHABET;
  const options = pickOptions(
    pool,
    item,
    (l) => ({ id: l.id, label: l.exampleMeaning, emoji: l.exampleEmoji }),
    (l) => l.id,
  );
  return {
    id: `en-${item.id}`,
    subject: 'english',
    promptLabel: '听一听，选出对应的图片',
    options,
    answerId: item.id,
  };
}

function makePinyinQuestion(item: (typeof ALL_PINYIN)[number]): GameQuestion {
  const pool = ALL_PINYIN;
  const options = pickOptions(
    pool,
    item,
    (p) => ({ id: p.id, label: p.symbol, emoji: p.exampleEmoji }),
    (p) => p.id,
  );
  return {
    id: `py-${item.id}`,
    subject: 'pinyin',
    promptLabel: '听标准拼音，选出正确答案',
    options,
    answerId: item.id,
  };
}

export function generateGameRound(progress: UserProgress, mode: GameMode): GameQuestion[] {
  const englishPool = getEnglishPool(progress);
  const pinyinPool = getPinyinPool(progress);

  let sources: GameQuestion[] = [];

  if (mode === 'english' || mode === 'mixed') {
    sources = sources.concat(
      shuffle(englishPool)
        .slice(0, mode === 'mixed' ? 3 : ROUND_SIZE)
        .map(makeEnglishQuestion),
    );
  }

  if (mode === 'pinyin' || mode === 'mixed') {
    sources = sources.concat(
      shuffle(pinyinPool)
        .slice(0, mode === 'mixed' ? 2 : ROUND_SIZE)
        .map(makePinyinQuestion),
    );
  }

  return shuffle(sources).slice(0, ROUND_SIZE);
}

export async function playQuestionAudio(question: GameQuestion, progress: UserProgress): Promise<void> {
  if (question.subject === 'pinyin') {
    const item = ALL_PINYIN.find((p) => p.id === question.answerId);
    if (item) void speakPinyinSymbol(item);
    return;
  }

  const word = getWordsByGrade(progress.currentGrade).find((w) => w.id === question.answerId);
  if (word) {
    await speakWord(word.word);
    return;
  }

  const letter = ALPHABET.find((l) => l.id === question.answerId);
  if (letter) await speakLetterWord(letter);
}

export function getGameModeLabel(mode: GameMode): string {
  if (mode === 'english') return '英语听音';
  if (mode === 'pinyin') return '拼音听音';
  return '混合闯关';
}
