import twemoji from 'twemoji';

const TWEMOJI_CDN = 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg';

/** 将 emoji 转为 Twemoji SVG 地址（跨平台统一可爱风格） */
export function getTwemojiUrl(emoji: string): string {
  const codePoint = twemoji.convert.toCodePoint(
    emoji.indexOf('\u200d') < 0 ? emoji : emoji.replace(/\u200d/g, '-'),
  );
  return `${TWEMOJI_CDN}/${codePoint}.svg`;
}
