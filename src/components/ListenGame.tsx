import { useEffect, useState } from 'react';
import type { GameMode, UserProgress } from '../types';
import { generateGameRound, getGameModeLabel, playQuestionAudio } from '../services/gameService';
import { addGameStars } from '../services/progressService';
import VisualIcon from './VisualIcon';
import AppIcon, { SubjectIcon } from './AppIcon';
import { Volume2 } from 'lucide-react';

interface Props {
  mode: GameMode;
  progress: UserProgress;
  onFinish: (updated: UserProgress) => void;
  onBack: () => void;
}

export default function ListenGame({ mode, progress, onFinish, onBack }: Props) {
  const [questions] = useState(() => generateGameRound(progress, mode));
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [finished, setFinished] = useState(false);
  const [playing, setPlaying] = useState(false);

  const current = questions[index];
  const total = questions.length;

  useEffect(() => {
    if (finished || !current) return;
    setPlaying(true);
    void playQuestionAudio(current, progress).finally(() => setPlaying(false));
  }, [index, finished, current, progress]);

  const handleReplay = () => {
    if (!current || playing) return;
    setPlaying(true);
    void playQuestionAudio(current, progress).finally(() => setPlaying(false));
  };

  const handleSelect = (optionId: string) => {
    if (feedback === 'correct' || finished || !current) return;

    if (optionId === current.answerId) {
      setFeedback('correct');
      const nextScore = score + 1;
      setScore(nextScore);

      setTimeout(() => {
        setFeedback(null);
        if (index + 1 >= total) {
          const updated = addGameStars(progress, nextScore);
          setFinished(true);
          onFinish(updated);
        } else {
          setIndex((i) => i + 1);
        }
      }, 900);
    } else {
      setFeedback('wrong');
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  if (questions.length === 0) {
    return (
      <div className="game-screen">
        <button className="back-btn" onClick={onBack}>← 返回</button>
        <div className="card game-empty">
          <SubjectIcon name="library" bg="#eff6ff" color="#2563eb" size={32} />
          <p>先学几个单词或拼音再来玩吧！</p>
        </div>
      </div>
    );
  }

  if (finished) {
    const perfect = score === total;
    return (
      <div className="game-screen">
        <div className="card game-result">
          <div className="game-result-icon">
            <AppIcon name={perfect ? 'trophy' : 'celebrate'} size={64} />
          </div>
          <h2>{perfect ? '全对太棒了！' : '闯关完成！'}</h2>
          <p>答对 {score}/{total} 题</p>
          <p className="game-result-stars stat-value-inline">
            获得 <AppIcon name="star" size={18} /> {score}{perfect ? ' + 3 全对奖励' : ''}
          </p>
          <button className="btn btn-primary" onClick={onBack}>继续玩</button>
        </div>
      </div>
    );
  }

  return (
    <div className="game-screen">
      <button className="back-btn" onClick={onBack}>← 返回</button>

      <div className="game-header">
        <span className="game-mode-tag">{getGameModeLabel(mode)}</span>
        <span className="game-progress-text">{index + 1}/{total}</span>
      </div>

      <div className="card game-question-card">
        <div className="game-listen-area">
          <button
            className={`game-listen-btn ${playing ? 'playing' : ''}`}
            onClick={handleReplay}
            aria-label="再听一次"
          >
            <Volume2 size={36} strokeWidth={2.2} />
          </button>
          <p className="game-prompt">{current.promptLabel}</p>
          <p className="game-hint">点喇叭再听一次</p>
        </div>

        <div className={`game-options ${feedback ?? ''}`}>
          {current.options.map((opt) => (
            <button
              key={opt.id}
              className={`game-option ${
                feedback === 'correct' && opt.id === current.answerId ? 'correct' : ''
              } ${
                feedback === 'wrong' && opt.id !== current.answerId ? 'dim' : ''
              }`}
              onClick={() => handleSelect(opt.id)}
            >
              <VisualIcon emoji={opt.emoji} size={44} alt={opt.label} className="game-option-img" />
              <span className="game-option-label">{opt.label}</span>
            </button>
          ))}
        </div>

        {feedback === 'wrong' && <div className="game-feedback wrong">再想想～</div>}
        {feedback === 'correct' && <div className="game-feedback correct">答对啦！</div>}
      </div>

      <div className="game-score-bar">
        {[...Array(total)].map((_, i) => (
          <span key={i} className={`game-dot ${i < score ? 'filled' : ''}`} />
        ))}
      </div>
    </div>
  );
}
