import type { PinyinItem } from '../types';
import { getPinyinBlendUrl, getPinyinSymbolUrl, playPinyinUrls } from './pinyinAudio';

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

async function speakChineseFallback(text: string): Promise<void> {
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
  utterance.rate = 0.75;
  window.speechSynthesis.speak(utterance);
}

/** 读拼音符号（声母/韵母/整体认读）— 本地标准录音 */
export async function speakPinyinSymbol(item: PinyinItem): Promise<void> {
  const ok = await playPinyinUrls([getPinyinSymbolUrl(item)]);
  if (!ok) console.warn(`拼音音频缺失: ${item.id}.mp3，请运行 npm run generate:pinyin-audio`);
}

/** 读例字 — 播放拼音符号标准读音 */
export function speakPinyinExample(item: PinyinItem): void {
  void speakPinyinSymbol(item);
}

/** 读口诀 — TTS */
export function speakPinyinMnemonic(item: PinyinItem): void {
  void speakChineseFallback(item.mnemonic);
}

/** 读拼读 — 本地音节录音 */
export async function speakPinyinBlend(item: PinyinItem): Promise<void> {
  const blendUrl = getPinyinBlendUrl(item);
  if (!blendUrl) return;

  const ok = await playPinyinUrls([blendUrl]);
  if (!ok) console.warn(`拼读音频缺失: blend/${item.id}.mp3`);
}
