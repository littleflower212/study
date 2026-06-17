import type { DailyTaskItem } from '../types';
import { speakLetter, speakLetterWord, speakWord, speakSentence } from '../services/speech';
import LearnExample from './LearnExample';

interface Props {
  item: DailyTaskItem;
  onComplete: () => void;
  onBack: () => void;
}

export default function LearnView({ item, onComplete, onBack }: Props) {
  const handleSpeak = () => {
    if (item.letter) speakLetter(item.letter);
    else if (item.word) speakWord(item.word.word);
    else if (item.sentence) speakSentence(item.sentence.en);
    else if (item.song) speakSentence(item.song.lines[0].en);
  };

  const handleSpeakLetterWord = () => {
    if (item.letter) speakLetterWord(item.letter);
  };

  switch (item.type) {
    case 'alphabet': {
      const l = item.letter!;
      return (
        <div>
          <button className="back-btn" onClick={onBack}>← 返回</button>
          <div className="card learn-card">
            <div className="learn-emoji">{l.exampleEmoji}</div>
            <div className="learn-main">{l.letter}</div>
            <div className="learn-phonetic">{l.phonetic} · 读音{l.soundTip}</div>
            <div className="learn-meaning">{l.exampleWord} — {l.exampleMeaning}</div>
            <div className="speak-buttons">
              <button className="btn btn-speak btn-speak-primary" onClick={handleSpeak}>
                🔊 真人发音 · 字母名
              </button>
              <button className="btn btn-speak btn-speak-secondary" onClick={handleSpeakLetterWord}>
                听例词 {l.exampleWord}
              </button>
            </div>
            <LearnExample
              en={`${l.letter} is for ${l.exampleWord}.`}
              cn={`${l.letter} 代表 ${l.exampleMeaning}`}
            />
          </div>
          <button className="btn btn-done" onClick={onComplete}>
            {item.completed ? '已完成 ✅' : '我学会了！⭐'}
          </button>
        </div>
      );
    }

    case 'word': {
      const w = item.word!;
      return (
        <div>
          <button className="back-btn" onClick={onBack}>← 返回</button>
          <div className="card learn-card">
            <div className="learn-emoji">{w.emoji}</div>
            <div className="learn-main">{w.word}</div>
            <div className="learn-phonetic">{w.phonetic}</div>
            <div className="learn-meaning">{w.meaning}</div>
            <button className="btn btn-speak btn-speak-primary" onClick={handleSpeak}>🔊 真人发音</button>
            <LearnExample en={w.example} cn={w.exampleCn} />
          </div>
          <button className="btn btn-done" onClick={onComplete}>
            {item.completed ? '已完成 ✅' : '我学会了！⭐'}
          </button>
        </div>
      );
    }

    case 'sentence': {
      const s = item.sentence!;
      return (
        <div>
          <button className="back-btn" onClick={onBack}>← 返回</button>
          <div className="card learn-card">
            <div className="learn-emoji">💬</div>
            <div className="learn-main" style={{ fontSize: '1.6rem' }}>{s.en}</div>
            <div className="learn-meaning">{s.cn}</div>
            <button className="btn btn-speak btn-speak-primary" onClick={handleSpeak}>🔊 真人发音</button>
          </div>
          <button className="btn btn-done" onClick={onComplete}>
            {item.completed ? '已完成 ✅' : '我学会了！⭐'}
          </button>
        </div>
      );
    }

    case 'song': {
      const s = item.song!;
      return (
        <div>
          <button className="back-btn" onClick={onBack}>← 返回</button>
          <div className="card">
            <div style={{ textAlign: 'center', marginBottom: 20 }}>
              <div style={{ fontSize: '3rem' }}>{s.emoji}</div>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>{s.titleCn}</h2>
              <p style={{ color: 'var(--text-light)' }}>{s.title}</p>
              <button className="btn btn-speak btn-speak-primary" onClick={handleSpeak} style={{ marginTop: 12 }}>
                🔊 真人发音
              </button>
            </div>
            {s.lines.map((line, i) => (
              <div key={i} className="song-line">
                <div className="song-line-en">{line.en}</div>
                <div className="song-line-cn">{line.cn}</div>
              </div>
            ))}
          </div>
          <button className="btn btn-done" onClick={onComplete}>
            {item.completed ? '已完成 ✅' : '唱完了！🎤'}
          </button>
        </div>
      );
    }

    case 'review':
      return (
        <div>
          <button className="back-btn" onClick={onBack}>← 返回</button>
          <div className="card learn-card">
            <div style={{ fontSize: '1rem', color: 'var(--text-light)', marginBottom: 8 }}>复习时间！你还记得吗？</div>
            {item.word && (
              <>
                <div className="learn-emoji">{item.word.emoji}</div>
                <div className="learn-main">{item.word.word}</div>
                <div className="learn-meaning">{item.word.meaning}</div>
              </>
            )}
            {item.letter && (
              <>
                <div className="learn-emoji">{item.letter.exampleEmoji}</div>
                <div className="learn-main">{item.letter.letter}</div>
                <div className="learn-meaning">{item.letter.exampleWord}</div>
                <div className="speak-buttons">
                  <button className="btn btn-speak btn-speak-primary" onClick={handleSpeak}>
                    🔊 真人发音
                  </button>
                  <button className="btn btn-speak btn-speak-secondary" onClick={handleSpeakLetterWord}>
                    听例词
                  </button>
                </div>
              </>
            )}
            {!item.letter && (
              <button className="btn btn-speak btn-speak-primary" onClick={handleSpeak}>🔊 真人发音</button>
            )}
          </div>
          <button className="btn btn-done" onClick={onComplete}>我记得！✅</button>
        </div>
      );

    default:
      return null;
  }
}
