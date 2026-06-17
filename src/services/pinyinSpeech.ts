import type { PinyinItem } from '../types';
import {
  getPinyinBlendUrls,
  getPinyinSymbolUrls,
  playPinyinUrls,
} from './pinyinAudio';

const CHINESE_VOICES = ['Tingting', 'Sinji', 'Meijia', 'Ting-Ting'];

let voicesReady: Promise<SpeechSynthesisVoice[]> | null = null;

function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  if (voicesReady) return voicesReady;
  voicesReady = new Promise((resolve) => {
    const pick = () => {
      const list = window.speechSynthesis.getVoices();
      if (list.length > 0) resolve(list);
    };
    pick();
    window.speechSynthesis.onvoiceschanged = pick;
    setTimeout(() => resolve(window.speechSynthesis.getVoices()), 500);
  });
  return voicesReady;
}

async function speakChinese(text: string): Promise<void> {
  if (!('speechSynthesis' in window) || !text.trim()) return;

  const voices = await loadVoices();
  const voice =
    CHINESE_VOICES.map((n) => voices.find((v) => v.name.includes(n))).find(Boolean) ??
    voices.find((v) => v.lang.startsWith('zh-CN')) ??
    voices.find((v) => v.lang.startsWith('zh'));

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'zh-CN';
  if (voice) utterance.voice = voice;
  utterance.rate = 0.72;
  window.speechSynthesis.speak(utterance);
}

/** 读拼音符号 — 线上标准录音优先 */
export async function speakPinyinSymbol(item: PinyinItem): Promise<void> {
  const ok = await playPinyinUrls(getPinyinSymbolUrls(item));
  if (!ok) console.warn(`拼音音频加载失败: ${item.symbol}`);
}

export function speakPinyinExample(item: PinyinItem): void {
  void speakPinyinSymbol(item);
}

/** 读趣味口诀 */
export function speakPinyinMnemonic(item: PinyinItem): void {
  void speakChinese(item.mnemonic);
}

/** 读拼读 — 线上音节录音 */
export async function speakPinyinBlend(item: PinyinItem): Promise<void> {
  const urls = getPinyinBlendUrls(item);
  if (urls.length === 0) return;
  const ok = await playPinyinUrls(urls);
  if (!ok) console.warn(`拼读音频加载失败: ${item.blendResult}`);
}
