import { useState } from 'react';
import type { UserProgress } from '../types';
import { SONGS } from '../data/songs';
import LearnView from '../components/LearnView';
import VisualIcon from '../components/VisualIcon';
import type { DailyTaskItem } from '../types';

interface Props {
  progress: UserProgress;
}

export default function SongsPage({ progress }: Props) {
  const [activeItem, setActiveItem] = useState<DailyTaskItem | null>(null);
  const learnedSet = new Set(progress.learnedSongIds);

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
      <h2 className="page-title">英语儿歌 🎵</h2>
      <p className="page-subtitle">
        已学会 {progress.learnedSongIds.length}/{SONGS.length} 首儿歌
      </p>
      {SONGS.map((song) => (
        <div
          key={song.id}
          className="song-list-item"
          onClick={() =>
            setActiveItem({
              id: `song-${song.id}`,
              type: 'song',
              subject: 'english',
              song,
              completed: learnedSet.has(song.id),
            })
          }
        >
          <div className="task-emoji">
            <VisualIcon emoji={song.emoji} size={40} alt={song.titleCn} />
          </div>
          <div className="task-info">
            <div className="task-title">{song.titleCn}</div>
            <div className="task-desc">{song.title}</div>
          </div>
          <div>{learnedSet.has(song.id) ? '✅' : '▶️'}</div>
        </div>
      ))}
    </div>
  );
}
