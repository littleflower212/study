import type { UserProgress } from '../types';
import { ALPHABET } from '../data/alphabet';
import { ALL_PINYIN } from '../data/pinyin';
import { MATH_LESSONS } from '../data/math';
import { getWeekTasks } from '../services/planService';
import InstallGuide from '../components/InstallGuide';
import AppIcon from '../components/AppIcon';
import { isNativeApp } from '../utils/platform';

interface Props {
  progress: UserProgress;
}

export default function ProgressPage({ progress }: Props) {
  const weekTasks = getWeekTasks(progress);

  return (
    <div>
      <h2 className="page-title">学习进度</h2>
      <p className="page-subtitle">
        {progress.childName} 的学习成果
        {isNativeApp && <span className="native-badge"> App 版</span>}
      </p>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{(progress.learnedMathIds ?? []).length}</div>
          <div className="stat-label">数学 / {MATH_LESSONS.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{(progress.learnedPinyinIds ?? []).length}</div>
          <div className="stat-label">拼音 / {ALL_PINYIN.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{progress.learnedLetterIds.length}</div>
          <div className="stat-label">字母 / {ALPHABET.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-value stat-value-inline">
            <AppIcon name="star" size={20} /> {progress.totalStars}
          </div>
          <div className="stat-label">累计星星</div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ fontWeight: 800, marginBottom: 12 }}>本周学习日历</h3>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'space-between' }}>
          {weekTasks.map((t) => {
            const isToday = t.date === new Date().toISOString().split('T')[0];
            const done = t.items.length > 0 && t.items.every((i) => i.completed);
            return (
              <div key={t.date} style={{ textAlign: 'center', flex: 1 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 4px',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    background: done ? 'var(--green)' : isToday ? 'var(--accent)' : '#e5e7eb',
                    color: done ? 'white' : 'var(--text)',
                    border: isToday ? '3px solid var(--primary)' : 'none',
                  }}
                >
                  {done ? '✓' : new Date(t.date).getDate()}
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-light)' }}>
                  {['日', '一', '二', '三', '四', '五', '六'][new Date(t.date).getDay()]}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {!isNativeApp && <InstallGuide />}

      <div className="card">
        <h3 style={{ fontWeight: 800, marginBottom: 8 }}>学习阶段说明</h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', lineHeight: 1.8 }}>
          <strong>英语</strong>：字母 → 单词 → 句子 → 儿歌<br /><br />
          <strong>拼音</strong>：声母 → 韵母 → 整体认读<br /><br />
          <strong>数学</strong>：认数(0-20) → 加减法(20以内) → 找规律 → 填未知数 → 应用题<br /><br />
          <strong>每日任务</strong>：英语 + 拼音 + 数学，三科同步启蒙
        </p>
      </div>
    </div>
  );
}
