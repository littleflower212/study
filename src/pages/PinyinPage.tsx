import { useState } from 'react';
import type { UserProgress } from '../types';
import { INITIALS, FINALS, WHOLE_SYLLABLES, PINYIN_CATEGORY_LABELS } from '../data/pinyin';
import PinyinLearnView from '../components/PinyinLearnView';
import VisualIcon from '../components/VisualIcon';
import type { PinyinItem } from '../types';

interface Props {
  progress: UserProgress;
}

type Tab = 'initial' | 'final' | 'whole';

export default function PinyinPage({ progress }: Props) {
  const [tab, setTab] = useState<Tab>('initial');
  const [active, setActive] = useState<PinyinItem | null>(null);
  const learnedSet = new Set(progress.learnedPinyinIds ?? []);

  const lists: Record<Tab, PinyinItem[]> = {
    initial: INITIALS,
    final: FINALS,
    whole: WHOLE_SYLLABLES,
  };

  const currentList = lists[tab];
  const learnedCount = (progress.learnedPinyinIds ?? []).length;
  const totalCount = INITIALS.length + FINALS.length + WHOLE_SYLLABLES.length;

  if (active) {
    return (
      <PinyinLearnView
        item={active}
        completed={learnedSet.has(active.id)}
        onComplete={() => setActive(null)}
        onBack={() => setActive(null)}
      />
    );
  }

  return (
    <div>
      <h2 className="page-title">拼音 🀄</h2>
      <p className="page-subtitle">
        口诀朗朗上口，拼读超好玩！已学会 {learnedCount}/{totalCount} 个
      </p>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${(learnedCount / totalCount) * 100}%` }} />
      </div>

      <div className="pinyin-tabs">
        {(Object.keys(lists) as Tab[]).map((key) => (
          <button
            key={key}
            className={`pinyin-tab ${tab === key ? 'active' : ''}`}
            onClick={() => setTab(key)}
          >
            {PINYIN_CATEGORY_LABELS[key]}
          </button>
        ))}
      </div>

      <div className="alphabet-grid">
        {currentList.map((py) => (
          <div
            key={py.id}
            className={`alphabet-cell pinyin-cell ${learnedSet.has(py.id) ? 'learned' : ''}`}
            onClick={() => setActive(py)}
          >
            <div className="alphabet-letter">{py.symbol}</div>
            <div className="alphabet-emoji">
              <VisualIcon emoji={py.exampleEmoji} size={36} alt={py.exampleWord} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
