import type { DailyTaskItem, UserProgress } from '../types';

const STORAGE_KEY = 'english-learn-progress';

export const DEFAULT_PROGRESS: UserProgress = {
  childName: '',
  startDate: new Date().toISOString().split('T')[0],
  currentGrade: 1,
  streak: 0,
  lastStudyDate: '',
  learnedLetterIds: [],
  learnedWordIds: [],
  learnedSongIds: [],
  learnedPinyinIds: [],
  learnedMathIds: [],
  completedTaskDates: [],
  totalStars: 0,
  completedTodayDate: '',
  completedTodayItemIds: [],
  openedChestDates: [],
  gameWins: 0,
};

function normalizeProgress(raw: UserProgress): UserProgress {
  return {
    ...DEFAULT_PROGRESS,
    ...raw,
    learnedPinyinIds: raw.learnedPinyinIds ?? [],
    learnedMathIds: raw.learnedMathIds ?? [],
    completedTodayDate: raw.completedTodayDate ?? '',
    completedTodayItemIds: raw.completedTodayItemIds ?? [],
    openedChestDates: raw.openedChestDates ?? [],
    gameWins: raw.gameWins ?? 0,
  };
}

export function loadProgress(): UserProgress | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return normalizeProgress(JSON.parse(raw) as UserProgress);
  } catch {
    return null;
  }
}

export function saveProgress(progress: UserProgress): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function initProgress(childName: string): UserProgress {
  const progress: UserProgress = {
    ...DEFAULT_PROGRESS,
    childName,
    startDate: new Date().toISOString().split('T')[0],
  };
  saveProgress(progress);
  return progress;
}

function updateStreak(updated: UserProgress, taskDate: string): UserProgress {
  const today = new Date().toISOString().split('T')[0];
  if (taskDate !== today || updated.lastStudyDate === today) return updated;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];
  return {
    ...updated,
    streak: updated.lastStudyDate === yesterdayStr ? updated.streak + 1 : 1,
    lastStudyDate: today,
  };
}

export function isTaskItemDone(
  item: DailyTaskItem,
  progress: UserProgress,
  taskDate: string,
): boolean {
  const todayIds =
    progress.completedTodayDate === taskDate ? progress.completedTodayItemIds : [];
  if (todayIds.includes(item.id)) return true;
  return item.completed;
}

export function areAllTasksDone(
  items: DailyTaskItem[],
  progress: UserProgress,
  taskDate: string,
): boolean {
  if (items.length === 0) return false;
  return items.every((item) => isTaskItemDone(item, progress, taskDate));
}

export function markTaskItemDone(
  progress: UserProgress,
  itemId: string,
  taskDate: string,
): UserProgress {
  const ids =
    progress.completedTodayDate === taskDate
      ? progress.completedTodayItemIds
      : [];
  if (ids.includes(itemId)) return progress;

  const updated: UserProgress = {
    ...progress,
    completedTodayDate: taskDate,
    completedTodayItemIds: [...ids, itemId],
  };
  saveProgress(updated);
  return updated;
}

export function canOpenChest(progress: UserProgress, taskDate: string, allDone: boolean): boolean {
  if (!allDone) return false;
  return !progress.openedChestDates.includes(taskDate);
}

export function hasOpenedChestToday(progress: UserProgress, taskDate: string): boolean {
  return progress.openedChestDates.includes(taskDate);
}

export function openDailyChest(progress: UserProgress, taskDate: string): {
  progress: UserProgress;
  bonusStars: number;
} {
  if (progress.openedChestDates.includes(taskDate)) {
    return { progress, bonusStars: 0 };
  }

  const bonusStars = 5 + Math.floor(Math.random() * 6);
  const updated: UserProgress = {
    ...progress,
    totalStars: progress.totalStars + bonusStars,
    openedChestDates: [...progress.openedChestDates, taskDate],
  };
  saveProgress(updated);
  return { progress: updated, bonusStars };
}

export function addGameStars(progress: UserProgress, correctCount: number): UserProgress {
  const stars = correctCount + (correctCount === 5 ? 3 : 0);
  const updated: UserProgress = {
    ...progress,
    totalStars: progress.totalStars + stars,
    gameWins: progress.gameWins + (correctCount >= 3 ? 1 : 0),
  };
  saveProgress(updated);
  return updated;
}

export function completeItem(
  progress: UserProgress,
  type: 'alphabet' | 'word' | 'song' | 'pinyin' | 'math',
  entityId: string,
  taskDate: string,
): UserProgress {
  let updated = { ...progress };

  if (type === 'alphabet' && !updated.learnedLetterIds.includes(entityId)) {
    updated.learnedLetterIds = [...updated.learnedLetterIds, entityId];
    updated.totalStars += 1;
  }
  if (type === 'word' && !updated.learnedWordIds.includes(entityId)) {
    updated.learnedWordIds = [...updated.learnedWordIds, entityId];
    updated.totalStars += 2;
  }
  if (type === 'song' && !updated.learnedSongIds.includes(entityId)) {
    updated.learnedSongIds = [...updated.learnedSongIds, entityId];
    updated.totalStars += 3;
  }
  if (type === 'pinyin' && !updated.learnedPinyinIds.includes(entityId)) {
    updated.learnedPinyinIds = [...updated.learnedPinyinIds, entityId];
    updated.totalStars += 2;
  }
  if (type === 'math' && !updated.learnedMathIds.includes(entityId)) {
    updated.learnedMathIds = [...updated.learnedMathIds, entityId];
    updated.totalStars += 2;
  }

  updated = updateStreak(updated, taskDate);

  if (!updated.completedTaskDates.includes(taskDate)) {
    updated.completedTaskDates = [...updated.completedTaskDates, taskDate];
  }

  saveProgress(updated);
  return updated;
}

export function markReviewDone(progress: UserProgress): UserProgress {
  const updated = { ...progress, totalStars: progress.totalStars + 1 };
  saveProgress(updated);
  return updated;
}
