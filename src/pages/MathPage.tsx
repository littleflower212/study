import { useState } from 'react';
import type { UserProgress } from '../types';
import { MATH_LESSONS, MATH_CATEGORY_LABELS, getMathByCategory } from '../data/math';
import MathLearnView from '../components/MathLearnView';
import VisualIcon from '../components/VisualIcon';
import type { MathLesson, MathCategory } from '../types';

interface Props {
  progress: UserProgress;
}

const TABS: MathCategory[] = [
  'number', 'counting', 'compare', 'addition', 'subtraction',
  'sequence', 'missing', 'word', 'shape',
];

export default function MathPage({ progress }: Props) {
  const [tab, setTab] = useState<MathCategory>('number');
  const [active, setActive] = useState<MathLesson | null>(null);
  const learnedSet = new Set(progress.learnedMathIds ?? []);
  const list = getMathByCategory(tab);
  const learnedCount = (progress.learnedMathIds ?? []).length;

  if (active) {
    return (
      <MathLearnView
        lesson={active}
        completed={learnedSet.has(active.id)}
        onComplete={() => setActive(null)}
        onBack={() => setActive(null)}
      />
    );
  }

  return (
    <div>
      <h2 className="page-title">数学 🔢</h2>
      <p className="page-subtitle">
        已学会 {learnedCount}/{MATH_LESSONS.length} 课
      </p>
      <div className="progress-bar">
        <div
          className="progress-fill math-fill"
          style={{ width: `${(learnedCount / MATH_LESSONS.length) * 100}%` }}
        />
      </div>

      <div className="math-tabs">
        {TABS.map((key) => (
          <button
            key={key}
            className={`math-tab ${tab === key ? 'active' : ''}`}
            onClick={() => setTab(key)}
          >
            {MATH_CATEGORY_LABELS[key]}
          </button>
        ))}
      </div>

      <div className="math-lesson-list">
        {list.map((lesson) => (
          <div
            key={lesson.id}
            className={`math-lesson-item ${learnedSet.has(lesson.id) ? 'learned' : ''}`}
            onClick={() => setActive(lesson)}
          >
            <div className="task-emoji">
              <VisualIcon emoji={lesson.emoji} size={40} alt={lesson.title} />
            </div>
            <div className="task-info">
              <div className="task-title">{lesson.title}</div>
              <div className="task-desc">{lesson.description}</div>
            </div>
            <div>{learnedSet.has(lesson.id) ? '✅' : '▶️'}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
