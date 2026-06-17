import type { UserProgress } from '../types';

interface Props {
  progress: UserProgress;
  onNavigate: (page: 'alphabet' | 'songs') => void;
}

export default function EnglishPage({ progress, onNavigate }: Props) {
  const englishStars =
    progress.learnedLetterIds.length +
    progress.learnedWordIds.length * 2 +
    progress.learnedSongIds.length * 3;

  return (
    <div>
      <h2 className="page-title">英语 🔤</h2>
      <p className="page-subtitle">字母 · 单词 · 句子 · 儿歌</p>

      <div className="subject-cards">
        <div className="subject-card" onClick={() => onNavigate('alphabet')}>
          <div className="subject-card-emoji">🔤</div>
          <div className="subject-card-info">
            <div className="subject-card-title">字母表</div>
            <div className="subject-card-desc">
              已学 {progress.learnedLetterIds.length}/26
            </div>
          </div>
          <div className="subject-card-arrow">▶</div>
        </div>

        <div className="subject-card" onClick={() => onNavigate('songs')}>
          <div className="subject-card-emoji">🎵</div>
          <div className="subject-card-info">
            <div className="subject-card-title">英语儿歌</div>
            <div className="subject-card-desc">
              已学 {progress.learnedSongIds.length}/8 首
            </div>
          </div>
          <div className="subject-card-arrow">▶</div>
        </div>

        <div className="subject-card subject-card-static">
          <div className="subject-card-emoji">📚</div>
          <div className="subject-card-info">
            <div className="subject-card-title">单词库</div>
            <div className="subject-card-desc">
              已学 {progress.learnedWordIds.length} 个单词
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 16, textAlign: 'center' }}>
        <div className="stat-value">⭐ {englishStars}</div>
        <div className="stat-label">英语星星</div>
      </div>
    </div>
  );
}
