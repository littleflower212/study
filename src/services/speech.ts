import type { Letter } from '../types';

const PREFERRED_VOICES = [
  'Samantha',
  'Karen',
  'Daniel',
  'Google US English',
  'Microsoft Zira',
];

const audioCache = new Map<string, string>();
let currentAudio: HTMLAudioElement | null = null;
let voicesReady: Promise<SpeechSynthesisVoice[]> | null = null;

interface Phonetic {
  audio?: string;
}

function normalizeAudioUrl(url: string): string {
  return url.startsWith('//') ? `https:${url}` : url;
}

function pickUsAudio(phonetics: Phonetic[]): string | null {
  const withAudio = phonetics.filter((p) => p.audio);
  const us =
    withAudio.find((p) => /-us\.mp3|us\.mp3|_us_/i.test(p.audio!)) ??
    withAudio.find((p) => !/-uk\.mp3|uk\.mp3|_gb_/i.test(p.audio!));
  const chosen = us ?? withAudio[0];
  return chosen?.audio ? normalizeAudioUrl(chosen.audio) : null;
}

async function fetchWordAudioUrl(word: string): Promise<string | null> {
  const key = word.toLowerCase().trim();
  if (audioCache.has(key)) return audioCache.get(key)!;

  try {
    const res = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(key)}`,
    );
    if (!res.ok) return null;
    const data = await res.json();
    const url = pickUsAudio(data[0]?.phonetics ?? []);
    if (url) audioCache.set(key, url);
    return url;
  } catch {
    return null;
  }
}

function stopAll(): void {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

async function playAudioUrl(url: string): Promise<boolean> {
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

async function speakTts(text: string): Promise<void> {
  if (!('speechSynthesis' in window) || !text.trim()) return;

  const voices = await loadVoices();
  const voice =
    PREFERRED_VOICES.map((n) => voices.find((v) => v.name.includes(n))).find(Boolean) ??
    voices.find((v) => v.lang.startsWith('en-US')) ??
    voices.find((v) => v.lang.startsWith('en'));

  stopAll();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  if (voice) utterance.voice = voice;
  utterance.rate = 0.8;
  window.speechSynthesis.speak(utterance);
}

/** 优先播放词典真人录音（美式发音） */
async function speakWithDictionary(word: string): Promise<boolean> {
  const url = await fetchWordAudioUrl(word);
  if (!url) return false;
  return playAudioUrl(url);
}

/** 单词：真人发音 → 系统 TTS 备用 */
export async function speakWord(word: string): Promise<void> {
  const ok = await speakWithDictionary(word);
  if (!ok) await speakTts(word);
}

/** 字母例词：真人发音（推荐，最准确） */
export async function speakLetterWord(letter: Letter): Promise<void> {
  const ok = await speakWithDictionary(letter.exampleWord);
  if (!ok) await speakTts(letter.exampleWord);
}

/** 播放本地音频（打包在 public/audio/） */
async function playLocalAudio(relativePath: string): Promise<boolean> {
  const url = `${import.meta.env.BASE_URL}${relativePath}`;
  return playAudioUrl(url);
}

/** 字母名：本地真人录音 → TTS 备用 */
export async function speakLetter(letter: Letter): Promise<void> {
  const ok = await playLocalAudio(`audio/letters/${letter.id}.mp3`);
  if (!ok) await speakTts(letter.letterName);
}

/** 句子：系统 TTS */
export async function speakSentence(sentence: string): Promise<void> {
  await speakTts(sentence);
}
