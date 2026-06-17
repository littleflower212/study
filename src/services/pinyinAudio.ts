import type { PinyinItem } from '../types';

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

function localAudio(relativePath: string): string {
  return `${import.meta.env.BASE_URL}audio/pinyin/${relativePath}`;
}

/** 拼音符号本地录音：public/audio/pinyin/{id}.mp3 */
export function getPinyinSymbolUrl(item: PinyinItem): string {
  return localAudio(`${item.id}.mp3`);
}

/** 拼读本地录音：public/audio/pinyin/blend/{id}.mp3 */
export function getPinyinBlendUrl(item: PinyinItem): string | null {
  if (!item.blendResult) return null;
  return localAudio(`blend/${item.id}.mp3`);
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
