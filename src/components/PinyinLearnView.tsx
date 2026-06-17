import type { PinyinItem } from '../types';
import { speakPinyinMnemonic, speakPinyinExample, speakPinyinBlend } from '../services/pinyinSpeech';
import { PINYIN_CATEGORY_LABELS } from '../data/pinyin';
import { getPinyinFun } from '../data/funContent';
import VisualIcon from './VisualIcon';

interface Props {
  item: PinyinItem;
  onComplete: () => void;
  onBack: () => void;
  completed?: boolean;
}

export default function PinyinLearnView({ item, onComplete, onBack, completed }: Props) {
  const categoryLabel = PINYIN_CATEGORY_LABELS[item.category];
  const fun = getPinyinFun(item.id);

  return (
    <div>
      <button className="back-btn" onClick={onBack}>← 返回</button>
      <div className="card learn-card">
        <div className="badge badge-pinyin">{categoryLabel}</div>
        <div className="learn-emoji">
          <VisualIcon emoji={item.exampleEmoji} size={72} alt={item.exampleWord} />
        </div>
        <div className="learn-main pinyin-symbol">{item.symbol}</div>
        <div className="learn-phonetic">{item.examplePinyin}</div>
        <div className="learn-meaning">{item.exampleWord}</div>

        <div className="pinyin-mnemonic">🎵 {item.mnemonic}</div>
        {fun?.funTip && <div className="learn-fun-tip">💡 {fun.funTip}</div>}

        <div className="speak-buttons">
          <button className="btn btn-speak btn-speak-primary" onClick={() => speakPinyinExample(item)}>
            🔊 标准读音
          </button>
          <button className="btn btn-speak btn-speak-secondary" onClick={() => speakPinyinMnemonic(item)}>
            听口诀
          </button>
        </div>

        {item.blendResult && (
          <div className="pinyin-blend">
            <div className="pinyin-blend-formula">
              <span>{item.blendInitial}</span>
              <span className="pinyin-blend-plus">+</span>
              <span>{item.blendFinal}</span>
              <span className="pinyin-blend-eq">=</span>
              <span className="pinyin-blend-result">{item.blendResult}</span>
            </div>
            <div className="pinyin-blend-word">
              <VisualIcon emoji={item.blendEmoji ?? '✨'} size={28} alt={item.blendWord} /> {item.blendWord}
            </div>
            <button className="btn btn-speak btn-speak-primary" onClick={() => speakPinyinBlend(item)}>
              🔊 听拼读
            </button>
          </div>
        )}
      </div>
      <button className="btn btn-done" onClick={onComplete}>
        {completed ? '已完成 ✅' : '我学会了！⭐'}
      </button>
    </div>
  );
}
