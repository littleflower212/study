import { useState } from 'react';
import type { MathLesson } from '../types';
import { MATH_CATEGORY_LABELS } from '../data/math';
import VisualIcon from './VisualIcon';

interface Props {
  lesson: MathLesson;
  onComplete: () => void;
  onBack: () => void;
  completed?: boolean;
}

export default function MathLearnView({ lesson, onComplete, onBack, completed }: Props) {
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const { data, questionType } = lesson;
  const options = data.options ?? [];
  const showEmojiVisual = !data.hideEmojiVisual && (data.a ?? 0) <= 10 && (data.b ?? 0) <= 10;

  const handleSelect = (opt: number | string) => {
    if (feedback === 'correct') return;
    if (opt === data.answer) {
      setFeedback('correct');
    } else {
      setFeedback('wrong');
      setTimeout(() => setFeedback(null), 1200);
    }
  };

  const renderAddSubtractVisual = () => {
    if (!showEmojiVisual) {
      return (
        <div className="math-formula-text math-formula-large">
          {data.a} {data.operator} {data.b} = ?
        </div>
      );
    }
    return (
      <>
        <div className="math-formula">
          {questionType === 'add' ? (
            <>
              <div className="math-emoji-row small">
                {Array.from({ length: data.a ?? 0 }).map((_, i) => (
                  <span key={`a${i}`} className="math-emoji-item">
                    <VisualIcon emoji={lesson.emoji} size={28} alt="" />
                  </span>
                ))}
              </div>
              <div className="math-op">+</div>
              <div className="math-emoji-row small">
                {Array.from({ length: data.b ?? 0 }).map((_, i) => (
                  <span key={`b${i}`} className="math-emoji-item">
                    <VisualIcon emoji={lesson.emoji} size={28} alt="" />
                  </span>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="math-emoji-row small">
                {Array.from({ length: data.a ?? 0 }).map((_, i) => (
                  <span key={i} className="math-emoji-item">
                    <VisualIcon emoji={lesson.emoji} size={28} alt="" />
                  </span>
                ))}
              </div>
              <div className="math-op">拿走 {data.b} 个</div>
            </>
          )}
        </div>
        <div className="math-formula-text">
          {data.a} {data.operator} {data.b} = ?
        </div>
      </>
    );
  };

  const renderVisual = () => {
    switch (questionType) {
      case 'recognize':
        return (
          <div className="math-visual">
            <div className="math-big-number">{data.number}</div>
            <div className="math-visual-hint">认识这个数字</div>
          </div>
        );
      case 'count':
        return (
          <div className="math-visual">
            <div className={`math-emoji-row ${(data.countTarget ?? 0) > 10 ? 'compact' : ''}`}>
              {Array.from({ length: data.countTarget ?? 0 }).map((_, i) => (
                <span key={i} className="math-emoji-item">
                  <VisualIcon emoji={data.countEmoji ?? lesson.emoji} size={28} alt="" />
                </span>
              ))}
            </div>
            <div className="math-visual-hint">数一数有几个？</div>
          </div>
        );
      case 'compare':
        return (
          <div className="math-visual">
            <div className="math-compare-row">
              <div className="math-compare-box">{data.left}</div>
              <div className="math-compare-vs">VS</div>
              <div className="math-compare-box">{data.right}</div>
            </div>
            <div className="math-visual-hint">哪个数更大？</div>
          </div>
        );
      case 'compare3':
        return (
          <div className="math-visual">
            <div className="math-compare3-row">
              <div className="math-compare-box">{data.left}</div>
              <div className="math-compare-box">{data.right}</div>
              <div className="math-compare-box">{data.third}</div>
            </div>
            <div className="math-visual-hint">{lesson.description}</div>
          </div>
        );
      case 'add':
      case 'subtract':
        return <div className="math-visual">{renderAddSubtractVisual()}</div>;
      case 'missing': {
        const pos = data.missingPos ?? 'result';
        const formula =
          pos === 'left' ? `? + ${data.b} = ${(data.a ?? 0) + (data.b ?? 0)}` :
          pos === 'right' ? `${data.a} + ? = ${(data.a ?? 0) + (data.b ?? 0)}` :
          `${data.a} + ${data.b} = ?`;
        return (
          <div className="math-visual">
            <div className="math-formula-text math-formula-large">{formula}</div>
            <div className="math-visual-hint">填出 ? 代表的数字</div>
          </div>
        );
      }
      case 'sequence':
        return (
          <div className="math-visual">
            <div className="math-sequence-row">
              {(data.sequence ?? []).map((n, i) => (
                <span key={i} className="math-sequence-num">{n}</span>
              ))}
              <span className="math-sequence-num math-sequence-q">?</span>
            </div>
            <div className="math-visual-hint">{lesson.description}</div>
          </div>
        );
      case 'word':
        return (
          <div className="math-visual">
            <p className="math-story">{data.story}</p>
            <div className="math-formula-text">
              {data.a} {data.operator} {data.b} = ?
            </div>
          </div>
        );
      case 'shape':
        return (
          <div className="math-visual">
            <div className="math-shape-symbol">{data.shapeSymbol}</div>
            <div className="math-visual-hint">{lesson.description}</div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div>
      <button className="back-btn" onClick={onBack}>← 返回</button>
      <div className="card learn-card">
        <div className="badge badge-math">{MATH_CATEGORY_LABELS[lesson.category]}</div>
        <div className="learn-emoji">
          <VisualIcon emoji={lesson.emoji} size={72} alt={lesson.title} />
        </div>
        <div className="learn-main math-title">{lesson.title}</div>

        {renderVisual()}

        <div className={`math-feedback ${feedback ?? ''}`}>
          {feedback === 'correct' && '🎉 太棒了！答对啦！'}
          {feedback === 'wrong' && '🤔 再想想哦～'}
        </div>

        <div className="math-options">
          {options.map((opt, i) => (
            <button
              key={i}
              className={`math-option ${feedback === 'correct' && opt === data.answer ? 'correct' : ''}`}
              onClick={() => handleSelect(opt)}
              disabled={feedback === 'correct'}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {feedback === 'correct' && (
        <button className="btn btn-done" onClick={onComplete}>
          {completed ? '已完成 ✅' : '我学会了！⭐'}
        </button>
      )}
    </div>
  );
}
