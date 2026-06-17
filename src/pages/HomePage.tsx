import { useState } from 'react';
import type { UserProgress, DailyTaskItem } from '../types';
import { getTodayTask, getLearningRoadmap } from '../services/planService';
import { completeItem, markReviewDone, markTaskItemDone, areAllTasksDone, isTaskItemDone } from '../services/progressService';
import TaskCard from '../components/TaskCard';
import LearnView from '../components/LearnView';
import PinyinLearnView from '../components/PinyinLearnView';
import MathLearnView from '../components/MathLearnView';
import DailyChest from '../components/DailyChest';
import AppIcon, { SubjectIcon, type AppIconName } from '../components/AppIcon';

interface Props {
  progress: UserProgress;
  onProgressUpdate: (p: UserProgress) => void;
}

export default function HomePage({ progress, onProgressUpdate }: Props) {
  const [activeItem, setActiveItem] = useState<DailyTaskItem | null>(null);
  const task = getTodayTask(progress);
  const roadmap = getLearningRoadmap(progress);
  const doneCount = task.items.filter((i) => isTaskItemDone(i, progress, task.date)).length;
  const totalCount = task.items.length;
  const progressPct = totalCount > 0 ? (doneCount / totalCount) * 100 : 0;
  const allDone = areAllTasksDone(task.items, progress, task.date);

  const englishItems = task.items.filter((i) => i.subject === 'english');
  const pinyinItems = task.items.filter((i) => i.subject === 'pinyin');
  const mathItems = task.items.filter((i) => i.subject === 'math');

  const handleComplete = () => {
    if (!activeItem) return;
    let updated = progress;

    if (activeItem.type === 'review' || activeItem.type === 'sentence') {
      updated = markReviewDone(progress);
    } else if (activeItem.type === 'pinyin-review' || activeItem.type === 'math-review') {
      updated = markReviewDone(progress);
    } else if (activeItem.type === 'alphabet' && activeItem.letter) {
      updated = completeItem(progress, 'alphabet', activeItem.letter.id, task.date);
    } else if (activeItem.type === 'word' && activeItem.word) {
      updated = completeItem(progress, 'word', activeItem.word.id, task.date);
    } else if (activeItem.type === 'song' && activeItem.song) {
      updated = completeItem(progress, 'song', activeItem.song.id, task.date);
    } else if (activeItem.type === 'pinyin' && activeItem.pinyin) {
      updated = completeItem(progress, 'pinyin', activeItem.pinyin.id, task.date);
    } else if (activeItem.type === 'math' && activeItem.math) {
      updated = completeItem(progress, 'math', activeItem.math.id, task.date);
    }

    updated = markTaskItemDone(updated, activeItem.id, task.date);
    onProgressUpdate(updated);
    setActiveItem(null);
  };

  if (activeItem?.math && (activeItem.type === 'math' || activeItem.type === 'math-review')) {
    return (
      <MathLearnView
        lesson={activeItem.math}
        completed={activeItem.completed}
        onComplete={handleComplete}
        onBack={() => setActiveItem(null)}
      />
    );
  }

  if (activeItem?.pinyin && (activeItem.type === 'pinyin' || activeItem.type === 'pinyin-review')) {
    return (
      <PinyinLearnView
        item={activeItem.pinyin}
        completed={activeItem.completed}
        onComplete={handleComplete}
        onBack={() => setActiveItem(null)}
      />
    );
  }

  if (activeItem) {
    return (
      <LearnView
        item={activeItem}
        onComplete={handleComplete}
        onBack={() => setActiveItem(null)}
      />
    );
  }

  const renderSection = (title: string, icon: AppIconName, items: DailyTaskItem[]) => {
    if (items.length === 0) return null;
    const iconStyle =
      icon === 'english'
        ? { bg: '#eff6ff', color: '#2563eb' }
        : icon === 'pinyin'
          ? { bg: '#fdf2f8', color: '#db2777' }
          : { bg: '#fffbeb', color: '#d97706' };
    return (
      <>
        <h3 className="section-title section-title-icon">
          <SubjectIcon name={icon} bg={iconStyle.bg} color={iconStyle.color} size={20} />
          {title}
        </h3>
        {items.map((item) => (
          <TaskCard key={item.id} item={item} onClick={() => setActiveItem(item)} />
        ))}
      </>
    );
  };

  return (
    <div>
      <div className="header-greeting">
        <div className="greeting-text">
          <h2>你好，{progress.childName}！</h2>
          <p>今天是第 {task.dayIndex + 1} 天 · {task.phaseLabel}</p>
        </div>
        {progress.streak > 0 && (
          <div className="streak-badge stat-value-inline">
            <AppIcon name="fire" size={16} /> {progress.streak}天
          </div>
        )}
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 700 }}>今日进度</span>
          <span className="stars stat-value-inline">
            <AppIcon name="star" size={18} /> {progress.totalStars}
          </span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>
          已完成 {doneCount}/{totalCount} 项任务
        </div>
      </div>

      <DailyChest
        progress={progress}
        taskDate={task.date}
        allDone={allDone}
        onOpen={onProgressUpdate}
      />

      {task.items.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 32 }}>
          <div className="empty-state-icon">
            <AppIcon name="celebrate" size={56} />
          </div>
          <p style={{ marginTop: 12, fontWeight: 700 }}>今天没有新任务啦！</p>
        </div>
      ) : (
        <>
          {renderSection('英语', 'english', englishItems)}
          {renderSection('拼音', 'pinyin', pinyinItems)}
          {renderSection('数学', 'math', mathItems)}
        </>
      )}

      <div className="card" style={{ marginTop: 20 }}>
        <h3 style={{ fontWeight: 800, marginBottom: 12 }}>学习路线</h3>
        {roadmap.map((step, i) => (
          <div key={i} className="roadmap-item">
            <div className={`roadmap-dot ${step.done ? 'done' : step.current ? 'current' : 'pending'}`}>
              {step.done ? '✓' : step.current ? '→' : i + 1}
            </div>
            <span style={{ fontWeight: step.current ? 700 : 400 }}>{step.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
