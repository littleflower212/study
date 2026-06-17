import { useState } from 'react';
import { getTwemojiUrl } from '../utils/twemojiUrl';

interface Props {
  emoji: string;
  size?: number;
  className?: string;
  alt?: string;
}

/** 用 Twemoji 图片渲染 emoji，比系统原生 emoji 更统一好看 */
export default function VisualIcon({ emoji, size = 48, className = '', alt = '' }: Props) {
  const [failed, setFailed] = useState(false);

  if (!emoji) return null;

  if (failed) {
    return (
      <span className={`visual-icon-fallback ${className}`} style={{ fontSize: size * 0.85 }}>
        {emoji}
      </span>
    );
  }

  return (
    <img
      src={getTwemojiUrl(emoji)}
      alt={alt}
      width={size}
      height={size}
      className={`visual-icon ${className}`}
      draggable={false}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
