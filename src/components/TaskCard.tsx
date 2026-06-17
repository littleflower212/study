import type { DailyTaskItem } from '../types';
import { PINYIN_CATEGORY_LABELS } from '../data/pinyin';
import VisualIcon from './VisualIcon';
import AppIcon from './AppIcon';

const TYPE_LABELS: Record<string, string> = {
  alphabet: '学字母',
  word: '学单词',
  sentence: '学句子',
  song: '唱儿歌',
  review: '复习',
  pinyin: '学拼音',
  'pinyin-review': '复习拼音',
  math: '数学练习',
  'math-review': '复习数学',
};

const TYPE_BADGE: Record<string, string> = {
  alphabet: 'badge-alphabet',
  word: 'badge-word',
  sentence: 'badge-sentence',
  song: 'badge-song',
  review: 'badge-review',
  pinyin: 'badge-pinyin',
  'pinyin-review': 'badge-pinyin',
  math: 'badge-math',
  'math-review': 'badge-math',
};

interface Props {
  item: DailyTaskItem;
  onClick: () => void;
}

export default function TaskCard({ item, onClick }: Props) {
  const getEmoji = () => {
    if (item.math) return item.math.emoji;
    if (item.pinyin) return item.pinyin.exampleEmoji;
    if (item.letter) return item.letter.exampleEmoji;
    if (item.word) return item.word.emoji;
    if (item.song) return item.song.emoji;
    if (item.sentence) return '💬';
    return '📖';
  };

  const getEmojiAlt = () => getTitle();

  const getTitle = () => {
    if (item.math) return item.math.title;
    if (item.pinyin) return item.pinyin.symbol;
    if (item.letter) return item.letter.letter;
    if (item.word) return item.word.word;
    if (item.song) return item.song.titleCn;
    if (item.sentence) return item.sentence.en;
    return '';
  };

  const getDesc = () => {
    if (item.math) return item.math.description;
    if (item.pinyin) {
      const cat = PINYIN_CATEGORY_LABELS[item.pinyin.category];
      return `${cat} · ${item.pinyin.exampleWord}`;
    }
    if (item.letter) return `${item.letter.exampleWord} ${item.letter.exampleMeaning}`;
    if (item.word) return item.word.meaning;
    if (item.song) return item.song.title;
    if (item.sentence) return item.sentence.cn;
    return '';
  };

  return (
    <div className={`task-item ${item.completed ? 'done' : ''}`} onClick={onClick}>
      <div className="task-emoji">
        <VisualIcon emoji={getEmoji()} size={40} alt={getEmojiAlt()} />
      </div>
      <div className="task-info">
        <div style={{ marginBottom: 4 }}>
          <span className={`badge ${TYPE_BADGE[item.type]}`}>{TYPE_LABELS[item.type]}</span>
        </div>
        <div className="task-title">{getTitle()}</div>
        <div className="task-desc">{getDesc()}</div>
      </div>
      <div className="task-check">
        {item.completed ? (
          <AppIcon name="check" size={22} className="task-check-icon done" />
        ) : (
          <AppIcon name="play" size={20} className="task-check-icon" />
        )}
      </div>
    </div>
  );
}
