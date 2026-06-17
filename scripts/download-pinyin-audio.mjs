#!/usr/bin/env node
/**
 * 下载标准拼音录音到 public/audio/pinyin/（需 Node 18+）
 * 来源：https://github.com/zispace/hanyu-pinyin-audio
 */
import { execFileSync } from 'node:child_process';
import { mkdir, stat } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'public/audio/pinyin');
const BLEND_DIR = join(OUT_DIR, 'blend');
const CDN = 'https://cdn.jsdelivr.net/gh/zispace/hanyu-pinyin-audio@data';

const INITIALS = [
  'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h',
  'j', 'q', 'x', 'zh', 'ch', 'sh', 'r', 'z', 'c', 's', 'y', 'w',
];

const FINALS = [
  ['a', 'hotoo'], ['o', 'misc'], ['e', 'misc'], ['i', 'misc'], ['u', 'misc'],
  ['ü', 'misc'], ['ai', 'misc'], ['ei', 'misc'], ['ui', 'misc'], ['ao', 'misc'],
  ['ou', 'misc'], ['iu', 'misc'], ['ie', 'misc'], ['üe', 'misc'], ['er', 'misc'],
  ['an', 'misc'], ['en', 'misc'], ['in', 'misc'], ['un', 'misc'], ['ün', 'misc'],
  ['ang', 'misc'], ['eng', 'misc'], ['ing', 'misc'], ['ong', 'misc'],
];

const WHOLE = [
  ['py-zhi', 'zhī'], ['py-chi', 'chī'], ['py-shi', 'shí'], ['py-ri', 'rì'],
  ['py-zi', 'zì'], ['py-ci', 'cí'], ['py-si', 'sì'], ['py-yi', 'yī'],
  ['py-wu', 'wǔ'], ['py-yu', 'yú'], ['py-ye', 'yè'], ['py-yue', 'yuè'],
  ['py-yuan', 'yuán'], ['py-yin', 'yīn'], ['py-yun', 'yún'], ['py-ying', 'yīng'],
];

const BLENDS = [
  ['py-b', 'ba'], ['py-p', 'pa'], ['py-m', 'ma'], ['py-f', 'fa'], ['py-d', 'da'],
  ['py-t', 'ta'], ['py-n', 'na'], ['py-l', 'la'], ['py-g', 'ga'], ['py-k', 'ka'],
  ['py-h', 'ha'], ['py-j', 'ji'], ['py-q', 'qi'], ['py-x', 'xi'], ['py-zh', 'zhi'],
  ['py-ch', 'chi'], ['py-sh', 'shi'], ['py-r', 'ri'], ['py-z', 'zi'], ['py-c', 'ci'],
  ['py-s', 'si'], ['py-y', 'yi'], ['py-w', 'wu'],
];

function extractTone(pinyin) {
  if (/[āēīōūǖ]/.test(pinyin)) return 1;
  if (/[áéíóúǘ]/.test(pinyin)) return 2;
  if (/[ǎěǐǒǔǚ]/.test(pinyin)) return 3;
  if (/[àèìòùǜ]/.test(pinyin)) return 4;
  return 1;
}

function toPlainSyllable(pinyin) {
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

function remoteUrl(...parts) {
  return `${CDN}/${parts.map((p) => encodeURIComponent(p)).join('/')}`;
}

async function download(url, dest) {
  await mkdir(dirname(dest), { recursive: true });
  execFileSync('curl', ['-sfL', '--retry', '3', '--retry-delay', '1', '-o', dest, url], {
    stdio: 'pipe',
  });
  const info = await stat(dest);
  if (info.size < 200) throw new Error(`文件过小 (${info.size}B)`);
  return info.size;
}

async function main() {
  await mkdir(BLEND_DIR, { recursive: true });
  const tasks = [];

  for (const sym of INITIALS) {
    tasks.push({
      url: remoteUrl('misc', '1-声母', `${sym}.mp3`),
      dest: join(OUT_DIR, `py-${sym}.mp3`),
      label: `声母 ${sym}`,
    });
  }

  for (const [sym, source] of FINALS) {
    const id = sym === 'ü' ? 'py-v' : sym === 'üe' ? 'py-ve' : sym === 'ün' ? 'py-vn' : `py-${sym}`;
    const url =
      source === 'hotoo'
        ? remoteUrl('github-hotoo', 'audio', `${sym}.mp3`)
        : remoteUrl('misc', '1-韵母', `${sym}.mp3`);
    tasks.push({ url, dest: join(OUT_DIR, `${id}.mp3`), label: `韵母 ${sym}` });
  }

  for (const [id, pinyin] of WHOLE) {
    const plain = toPlainSyllable(pinyin);
    const tone = extractTone(pinyin);
    tasks.push({
      url: remoteUrl('misc', '2-所有音节', `${plain}${tone}.mp3`),
      dest: join(OUT_DIR, `${id}.mp3`),
      label: `整体认读 ${id}`,
    });
  }

  for (const [id, syllable] of BLENDS) {
    tasks.push({
      url: remoteUrl('github-hotoo', 'audio', `${syllable}.mp3`),
      dest: join(BLEND_DIR, `${id}.mp3`),
      label: `拼读 ${syllable}`,
    });
  }

  let ok = 0;
  let fail = 0;

  for (const task of tasks) {
    try {
      const size = await download(task.url, task.dest);
      console.log(`✓ ${task.label} (${size}B)`);
      ok++;
    } catch (err) {
      console.error(`✗ ${task.label}: ${err.message}`);
      fail++;
    }
  }

  console.log(`\n完成：${ok} 成功，${fail} 失败，共 ${tasks.length} 个文件`);
  if (fail > 0) process.exit(1);
}

main();
