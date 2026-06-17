import { useState } from 'react';
import type { UserProgress } from '../types';
import { ALPHABET } from '../data/alphabet';
import { speakLetter } from '../services/speech';
import LearnView from '../components/LearnView';
import VisualIcon from '../components/VisualIcon';
import type { DailyTaskItem } from '../types';

interface Props {
  progress: UserProgress;
}

export default function AlphabetPage({ progress }: Props) {
  const [activeItem, setActiveItem] = useState<DailyTaskItem | null>(null);
  const learnedSet = new Set(progress.learnedLetterIds);

  if (activeItem) {
    return (
      <LearnView
        item={activeItem}
        onComplete={() => setActiveItem(null)}
        onBack={() => setActiveItem(null)}
      />
    );
  }

  return (
    <div>
      <h2 className="page-title">字母表 🔤</h2>
      <p className="page-subtitle">
        已学会 {progress.learnedLetterIds.length}/{ALPHABET.length} 个字母
      </p>
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${(progress.learnedLetterIds.length / ALPHABET.length) * 100}%` }}
        />
      </div>
      <div className="alphabet-grid">
        {ALPHABET.map((letter) => (
          <div
            key={letter.id}
            className={`alphabet-cell ${learnedSet.has(letter.id) ? 'learned' : ''}`}
            onClick={() => {
              speakLetter(letter);
              setActiveItem({
                id: `letter-${letter.id}`,
                type: 'alphabet',
                subject: 'english',
                letter,
                completed: learnedSet.has(letter.id),
              });
            }}
          >
            <div className="alphabet-letter">{letter.letter}</div>
            <div className="alphabet-emoji">
              <VisualIcon emoji={letter.exampleEmoji} size={36} alt={letter.exampleWord} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
