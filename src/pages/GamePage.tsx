import { useState } from 'react';
import type { GameMode, UserProgress } from '../types';
import ListenGame from '../components/ListenGame';
import AppIcon, { SubjectIcon, type AppIconName } from '../components/AppIcon';

interface Props {
  progress: UserProgress;
  onProgressUpdate: (p: UserProgress) => void;
}

const MODES: { id: GameMode; icon: AppIconName; title: string; desc: string; bg: string; color: string }[] = [
  { id: 'english', icon: 'english', title: '英语听音', desc: '听单词发音，选出对应图片', bg: '#eff6ff', color: '#2563eb' },
  { id: 'pinyin', icon: 'pinyin', title: '拼音听音', desc: '听标准拼音发音，选出正确答案', bg: '#fdf2f8', color: '#db2777' },
  { id: 'mixed', icon: 'mixed', title: '混合闯关', desc: '英语 + 拼音，5 题一关', bg: '#f0fdf4', color: '#16a34a' },
];

export default function GamePage({ progress, onProgressUpdate }: Props) {
  const [activeMode, setActiveMode] = useState<GameMode | null>(null);

  if (activeMode) {
    return (
      <ListenGame
        mode={activeMode}
        progress={progress}
        onFinish={onProgressUpdate}
        onBack={() => setActiveMode(null)}
      />
    );
  }

  return (
    <div>
      <h2 className="page-title">听音选答案</h2>
      <p className="page-subtitle">听一听，选出正确答案，赚星星</p>

      <div className="card game-stats-card">
        <div>
          <div className="game-stat-label">累计星星</div>
          <div className="game-stat-value stat-value-inline">
            <AppIcon name="star" size={20} /> {progress.totalStars}
          </div>
        </div>
        <div>
          <div className="game-stat-label">闯关次数</div>
          <div className="game-stat-value stat-value-inline">
            <AppIcon name="game" size={20} /> {progress.gameWins}
          </div>
        </div>
      </div>

      {MODES.map((mode) => (
        <button
          key={mode.id}
          className="card game-mode-card"
          onClick={() => setActiveMode(mode.id)}
        >
          <SubjectIcon name={mode.icon} bg={mode.bg} color={mode.color} size={24} />
          <div className="game-mode-info">
            <div className="game-mode-title">{mode.title}</div>
            <div className="game-mode-desc">{mode.desc}</div>
          </div>
          <span className="game-mode-arrow">→</span>
        </button>
      ))}

      <div className="card game-tip-card">
        <strong>小提示</strong>
        <p>每答对 1 题得 1 颗星星，5 题全对额外 +3 颗！</p>
      </div>
    </div>
  );
}
