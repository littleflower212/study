import type { UserProgress } from '../types';
import { ALL_PINYIN } from '../data/pinyin';
import { MATH_LESSONS } from '../data/math';
import { SubjectIcon, type AppIconName } from '../components/AppIcon';

export type LearnSubject = 'pinyin' | 'english' | 'math';

interface Props {
  progress: UserProgress;
  onNavigate: (subject: LearnSubject) => void;
}

export default function LearnPage({ progress, onNavigate }: Props) {
  const pinyinLearned = (progress.learnedPinyinIds ?? []).length;
  const mathLearned = (progress.learnedMathIds ?? []).length;
  const englishLearned =
    progress.learnedLetterIds.length +
    progress.learnedWordIds.length +
    progress.learnedSongIds.length;

  const subjects: {
    id: LearnSubject;
    icon: AppIconName;
    title: string;
    desc: string;
    bg: string;
    color: string;
  }[] = [
    {
      id: 'pinyin',
      icon: 'pinyin',
      title: '拼音',
      desc: `声母韵母 · ${pinyinLearned}/${ALL_PINYIN.length}`,
      bg: '#fdf2f8',
      color: '#db2777',
    },
    {
      id: 'english',
      icon: 'english',
      title: '英语',
      desc: `字母单词儿歌 · 已学 ${englishLearned} 项`,
      bg: '#eff6ff',
      color: '#2563eb',
    },
    {
      id: 'math',
      icon: 'math',
      title: '数学',
      desc: `认数加减 · ${mathLearned}/${MATH_LESSONS.length} 课`,
      bg: '#fffbeb',
      color: '#d97706',
    },
  ];

  return (
    <div>
      <h2 className="page-title">课程</h2>
      <p className="page-subtitle">选一个科目，开始今天的冒险吧！</p>

      <div className="subject-cards">
        {subjects.map((s) => (
          <button
            key={s.id}
            className="subject-card learn-subject-card"
            onClick={() => onNavigate(s.id)}
          >
            <SubjectIcon name={s.icon} bg={s.bg} color={s.color} />
            <div className="subject-card-info">
              <div className="subject-card-title">{s.title}</div>
              <div className="subject-card-desc">{s.desc}</div>
            </div>
            <div className="subject-card-arrow">▶</div>
          </button>
        ))}
      </div>

      <div className="card learn-hub-tip">
        <strong>小提示</strong>
        <p>「今日」页有每天的学习任务；「游戏」页可以听音闯关赚星星</p>
      </div>
    </div>
  );
}
