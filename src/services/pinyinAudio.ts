import type { PinyinItem } from '../types';

/** 开源标准拼音录音：https://github.com/zispace/hanyu-pinyin-audio */
const CDN = 'https://cdn.jsdelivr.net/gh/zispace/hanyu-pinyin-audio@data';

let currentAudio: HTMLAudioElement | null = null;

function stopAll(): void {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function cdnUrl(...parts: string[]): string {
  return `${CDN}/${parts.map((p) => encodeURIComponent(p)).join('/')}`;
}

function localAudio(relativePath: string): string {
  return `${import.meta.env.BASE_URL}audio/pinyin/${relativePath}`;
}

function extractTone(pinyin: string): number {
  if (/[āēīōūǖ]/.test(pinyin)) return 1;
  if (/[áéíóúǘ]/.test(pinyin)) return 2;
  if (/[ǎěǐǒǔǚ]/.test(pinyin)) return 3;
  if (/[àèìòùǜ]/.test(pinyin)) return 4;
  return 1;
}

function toPlainSyllable(pinyin: string): string {
  return pinyin
    .replace(/[āáǎà]/g, 'a')
    .replace(/[ēéěè]/g, 'e')
    .replace(/[īíǐì]/g, 'i')
    .replace(/[ōóǒò]/g, 'o')
    .replace(/[ūúǔù]/g, 'u')
    .replace(/[ǖǘǚǜ]/g, 'ü')
    .replace(/v/g, 'ü')
    .replace(/\d/g, '');
}

function finalSymbol(symbol: string): string {
  return symbol === 'v' ? 'ü' : symbol;
}

/** 线上标准读音 URL 列表（优先） */
export function getPinyinSymbolUrls(item: PinyinItem): string[] {
  const urls: string[] = [];

  if (item.category === 'initial') {
    urls.push(cdnUrl('misc', '1-声母', `${item.symbol}.mp3`));
    urls.push(localAudio(`${item.id}.mp3`));
    return urls;
  }

  if (item.category === 'final') {
    const sym = finalSymbol(item.symbol);
    if (sym === 'a') {
      urls.push(cdnUrl('github-hotoo', 'audio', 'a.mp3'));
    } else {
      urls.push(cdnUrl('misc', '1-韵母', `${sym}.mp3`));
    }
    urls.push(localAudio(`${item.id}.mp3`));
    return urls;
  }

  const plain = toPlainSyllable(item.examplePinyin);
  const tone = extractTone(item.examplePinyin);
  urls.push(cdnUrl('misc', '2-所有音节', `${plain}${tone}.mp3`));
  urls.push(cdnUrl('github-hotoo', 'audio', `${plain}.mp3`));
  urls.push(localAudio(`${item.id}.mp3`));
  return urls;
}

export function getPinyinBlendUrls(item: PinyinItem): string[] {
  if (!item.blendResult) return [];
  return [
    cdnUrl('github-hotoo', 'audio', `${item.blendResult}.mp3`),
    localAudio(`blend/${item.id}.mp3`),
  ];
}

async function tryPlayUrl(url: string): Promise<boolean> {
  stopAll();
  currentAudio = new Audio(url);
  try {
    await currentAudio.play();
    return true;
  } catch {
    currentAudio = null;
    return false;
  }
}

export async function playPinyinUrls(urls: string[]): Promise<boolean> {
  for (const url of urls) {
    if (await tryPlayUrl(url)) return true;
  }
  return false;
}

export function stopPinyinAudio(): void {
  stopAll();
}
