import type { PinyinItem } from '../../types';

/** 23 个声母 — 口诀参考洪恩/悟空识字 */
export const INITIALS: PinyinItem[] = [
  { id: 'py-b', symbol: 'b', category: 'initial', mnemonic: '右下半圆 b b b，波波波～', exampleWord: '波', exampleEmoji: '🌊', examplePinyin: 'bō', blendInitial: 'b', blendFinal: 'a', blendResult: 'ba', blendWord: '八', blendEmoji: '8️⃣' },
  { id: 'py-p', symbol: 'p', category: 'initial', mnemonic: '右上半圆 p p p，噗噗噗～', exampleWord: '坡', exampleEmoji: '⛰️', examplePinyin: 'pō', blendInitial: 'p', blendFinal: 'a', blendResult: 'pa', blendWord: '爬', blendEmoji: '🧗' },
  { id: 'py-m', symbol: 'm', category: 'initial', mnemonic: '两个门洞 m m m，摸摸摸～', exampleWord: '妈', exampleEmoji: '👩', examplePinyin: 'mā', blendInitial: 'm', blendFinal: 'a', blendResult: 'ma', blendWord: '妈', blendEmoji: '👩' },
  { id: 'py-f', symbol: 'f', category: 'initial', mnemonic: '一根拐杖 f f f，ffff～', exampleWord: '发', exampleEmoji: '💇', examplePinyin: 'fà', blendInitial: 'f', blendFinal: 'a', blendResult: 'fa', blendWord: '发', blendEmoji: '✨' },
  { id: 'py-d', symbol: 'd', category: 'initial', mnemonic: '左下半圆 d d d，得得得～', exampleWord: '大', exampleEmoji: '👍', examplePinyin: 'dà', blendInitial: 'd', blendFinal: 'a', blendResult: 'da', blendWord: '大', blendEmoji: '👍' },
  { id: 'py-t', symbol: 't', category: 'initial', mnemonic: '伞柄 t t t，特特特～', exampleWord: '他', exampleEmoji: '👦', examplePinyin: 'tā', blendInitial: 't', blendFinal: 'a', blendResult: 'ta', blendWord: '他', blendEmoji: '👦' },
  { id: 'py-n', symbol: 'n', category: 'initial', mnemonic: '一扇小门 n n n，嗯嗯嗯～', exampleWord: '奶', exampleEmoji: '🥛', examplePinyin: 'nǎi', blendInitial: 'n', blendFinal: 'a', blendResult: 'na', blendWord: '那', blendEmoji: '👉' },
  { id: 'py-l', symbol: 'l', category: 'initial', mnemonic: '一根木棍 l l l，啦啦啦～', exampleWord: '来', exampleEmoji: '👋', examplePinyin: 'lái', blendInitial: 'l', blendFinal: 'a', blendResult: 'la', blendWord: '拉', blendEmoji: '🤝' },
  { id: 'py-g', symbol: 'g', category: 'initial', mnemonic: '9字加弯 g g g，咯咯咯～', exampleWord: '哥', exampleEmoji: '👦', examplePinyin: 'gē', blendInitial: 'g', blendFinal: 'a', blendResult: 'ga', blendWord: '嘎', blendEmoji: '🦆' },
  { id: 'py-k', symbol: 'k', category: 'initial', mnemonic: '机关枪 k k k，咔咔咔～', exampleWord: '开', exampleEmoji: '🚪', examplePinyin: 'kāi', blendInitial: 'k', blendFinal: 'a', blendResult: 'ka', blendWord: '卡', blendEmoji: '💳' },
  { id: 'py-h', symbol: 'h', category: 'initial', mnemonic: '一把椅子 h h h，哈哈哈～', exampleWord: '好', exampleEmoji: '😄', examplePinyin: 'hǎo', blendInitial: 'h', blendFinal: 'a', blendResult: 'ha', blendWord: '哈', blendEmoji: '😄' },
  { id: 'py-j', symbol: 'j', category: 'initial', mnemonic: '竖左加点 j j j，鸡鸡鸡～', exampleWord: '鸡', exampleEmoji: '🐔', examplePinyin: 'jī', blendInitial: 'j', blendFinal: 'i', blendResult: 'ji', blendWord: '鸡', blendEmoji: '🐔' },
  { id: 'py-q', symbol: 'q', category: 'initial', mnemonic: '像气球 q q q，气气气～', exampleWord: '七', exampleEmoji: '7️⃣', examplePinyin: 'qī', blendInitial: 'q', blendFinal: 'i', blendResult: 'qi', blendWord: '七', blendEmoji: '7️⃣' },
  { id: 'py-x', symbol: 'x', category: 'initial', mnemonic: '大叉 x x x，西西西～', exampleWord: '西', exampleEmoji: '🌅', examplePinyin: 'xī', blendInitial: 'x', blendFinal: 'i', blendResult: 'xi', blendWord: '西', blendEmoji: '🌅' },
  { id: 'py-zh', symbol: 'zh', category: 'initial', mnemonic: '织毛衣 zh zh zh，知知知～', exampleWord: '知', exampleEmoji: '💡', examplePinyin: 'zhī', blendInitial: 'zh', blendFinal: 'i', blendResult: 'zhi', blendWord: '知', blendEmoji: '💡' },
  { id: 'py-ch', symbol: 'ch', category: 'initial', mnemonic: '吃苹果 ch ch ch，吃吃吃～', exampleWord: '吃', exampleEmoji: '🍎', examplePinyin: 'chī', blendInitial: 'ch', blendFinal: 'i', blendResult: 'chi', blendWord: '吃', blendEmoji: '🍽️' },
  { id: 'py-sh', symbol: 'sh', category: 'initial', mnemonic: '狮子 sh sh sh，狮狮狮～', exampleWord: '狮', exampleEmoji: '🦁', examplePinyin: 'shī', blendInitial: 'sh', blendFinal: 'i', blendResult: 'shi', blendWord: '十', blendEmoji: '🔟' },
  { id: 'py-r', symbol: 'r', category: 'initial', mnemonic: '日字 r r r，日日日～', exampleWord: '日', exampleEmoji: '☀️', examplePinyin: 'rì', blendInitial: 'r', blendFinal: 'i', blendResult: 'ri', blendWord: '日', blendEmoji: '☀️' },
  { id: 'py-z', symbol: 'z', category: 'initial', mnemonic: '字 z z z，字字字～', exampleWord: '字', exampleEmoji: '✍️', examplePinyin: 'zì', blendInitial: 'z', blendFinal: 'i', blendResult: 'zi', blendWord: '字', blendEmoji: '✍️' },
  { id: 'py-c', symbol: 'c', category: 'initial', mnemonic: '刺猬 c c c，次次次～', exampleWord: '词', exampleEmoji: '📝', examplePinyin: 'cí', blendInitial: 'c', blendFinal: 'i', blendResult: 'ci', blendWord: '次', blendEmoji: '🔄' },
  { id: 'py-s', symbol: 's', category: 'initial', mnemonic: '丝 s s s，四四四～', exampleWord: '四', exampleEmoji: '4️⃣', examplePinyin: 'sì', blendInitial: 's', blendFinal: 'i', blendResult: 'si', blendWord: '四', blendEmoji: '4️⃣' },
  { id: 'py-y', symbol: 'y', category: 'initial', mnemonic: '树杈 y y y，衣衣衣～', exampleWord: '衣', exampleEmoji: '👕', examplePinyin: 'yī', blendInitial: 'y', blendFinal: 'i', blendResult: 'yi', blendWord: '一', blendEmoji: '1️⃣' },
  { id: 'py-w', symbol: 'w', category: 'initial', mnemonic: '屋 w w w，屋屋屋～', exampleWord: '我', exampleEmoji: '🙋', examplePinyin: 'wǒ', blendInitial: 'w', blendFinal: 'u', blendResult: 'wu', blendWord: '五', blendEmoji: '5️⃣' },
];

/** 24 个韵母 */
export const FINALS: PinyinItem[] = [
  { id: 'py-a', symbol: 'a', category: 'final', mnemonic: '张大嘴巴 a a a，啊——！', exampleWord: '啊', exampleEmoji: '😮', examplePinyin: 'ā' },
  { id: 'py-o', symbol: 'o', category: 'final', mnemonic: '圆圆嘴巴 o o o，哦！', exampleWord: '哦', exampleEmoji: '😯', examplePinyin: 'ó' },
  { id: 'py-e', symbol: 'e', category: 'final', mnemonic: '扁扁嘴巴 e e e，鹅鹅鹅～', exampleWord: '鹅', exampleEmoji: '🦢', examplePinyin: 'é' },
  { id: 'py-i', symbol: 'i', category: 'final', mnemonic: '牙齿对齐 i i i，衣衣衣～', exampleWord: '衣', exampleEmoji: '👕', examplePinyin: 'yī' },
  { id: 'py-u', symbol: 'u', category: 'final', mnemonic: '嘴巴突出 u u u，乌乌乌～', exampleWord: '乌', exampleEmoji: '🐦', examplePinyin: 'wū' },
  { id: 'py-v', symbol: 'ü', category: 'final', mnemonic: '撅嘴 ü ü ü，鱼鱼鱼～', exampleWord: '鱼', exampleEmoji: '🐟', examplePinyin: 'yú' },
  { id: 'py-ai', symbol: 'ai', category: 'final', mnemonic: '挨在一起 ai ai ai，爱爱爱～', exampleWord: '爱', exampleEmoji: '❤️', examplePinyin: 'ài' },
  { id: 'py-ei', symbol: 'ei', category: 'final', mnemonic: '诶诶诶 ei ei ei～', exampleWord: '诶', exampleEmoji: '👂', examplePinyin: 'ēi' },
  { id: 'py-ui', symbol: 'ui', category: 'final', mnemonic: '围成圈 ui ui ui，围围围～', exampleWord: '围', exampleEmoji: '⭕', examplePinyin: 'wéi' },
  { id: 'py-ao', symbol: 'ao', category: 'final', mnemonic: '穿棉袄 ao ao ao，袄袄袄～', exampleWord: '袄', exampleEmoji: '🧥', examplePinyin: 'ǎo' },
  { id: 'py-ou', symbol: 'ou', category: 'final', mnemonic: '欧洲 ou ou ou，欧欧欧～', exampleWord: '欧', exampleEmoji: '🌍', examplePinyin: 'ōu' },
  { id: 'py-iu', symbol: 'iu', category: 'final', mnemonic: '放牛 iu iu iu，牛牛牛～', exampleWord: '牛', exampleEmoji: '🐮', examplePinyin: 'niú' },
  { id: 'py-ie', symbol: 'ie', category: 'final', mnemonic: '胜利 ie ie ie，耶耶耶～', exampleWord: '耶', exampleEmoji: '✌️', examplePinyin: 'yé' },
  { id: 'py-ve', symbol: 'üe', category: 'final', mnemonic: '月亮 üe üe üe，月月月～', exampleWord: '月', exampleEmoji: '🌙', examplePinyin: 'yuè' },
  { id: 'py-er', symbol: 'er', category: 'final', mnemonic: '掏耳朵 er er er，耳耳耳～', exampleWord: '耳', exampleEmoji: '👂', examplePinyin: 'ěr' },
  { id: 'py-an', symbol: 'an', category: 'final', mnemonic: '安心 an an an，安安安～', exampleWord: '安', exampleEmoji: '😌', examplePinyin: 'ān' },
  { id: 'py-en', symbol: 'en', category: 'final', mnemonic: '感恩 en en en，恩恩恩～', exampleWord: '恩', exampleEmoji: '🙏', examplePinyin: 'ēn' },
  { id: 'py-in', symbol: 'in', category: 'final', mnemonic: '听音乐 in in in，音音音～', exampleWord: '音', exampleEmoji: '🎵', examplePinyin: 'yīn' },
  { id: 'py-un', symbol: 'un', category: 'final', mnemonic: '温暖 un un un，温温温～', exampleWord: '温', exampleEmoji: '🌡️', examplePinyin: 'wēn' },
  { id: 'py-vn', symbol: 'ün', category: 'final', mnemonic: '看云 ün ün ün，云云云～', exampleWord: '云', exampleEmoji: '☁️', examplePinyin: 'yún' },
  { id: 'py-ang', symbol: 'ang', category: 'final', mnemonic: '昂首 ang ang ang，昂昂昂～', exampleWord: '昂', exampleEmoji: '📣', examplePinyin: 'áng' },
  { id: 'py-eng', symbol: 'eng', category: 'final', mnemonic: '开灯 eng eng eng，灯灯灯～', exampleWord: '灯', exampleEmoji: '💡', examplePinyin: 'dēng' },
  { id: 'py-ing', symbol: 'ing', category: 'final', mnemonic: '老鹰 ing ing ing，鹰鹰鹰～', exampleWord: '鹰', exampleEmoji: '🦅', examplePinyin: 'yīng' },
  { id: 'py-ong', symbol: 'ong', category: 'final', mnemonic: '敲钟 ong ong ong，钟钟钟～', exampleWord: '钟', exampleEmoji: '🔔', examplePinyin: 'zhōng' },
];

/** 16 个整体认读音节 */
export const WHOLE_SYLLABLES: PinyinItem[] = [
  { id: 'py-zhi', symbol: 'zhi', category: 'whole', mnemonic: '整体认读：织织织 zhi zhi zhi～', exampleWord: '知', exampleEmoji: '💡', examplePinyin: 'zhī' },
  { id: 'py-chi', symbol: 'chi', category: 'whole', mnemonic: '整体认读：吃吃吃 chi chi chi～', exampleWord: '吃', exampleEmoji: '🍎', examplePinyin: 'chī' },
  { id: 'py-shi', symbol: 'shi', category: 'whole', mnemonic: '整体认读：狮狮狮 shi shi shi～', exampleWord: '十', exampleEmoji: '🔟', examplePinyin: 'shí' },
  { id: 'py-ri', symbol: 'ri', category: 'whole', mnemonic: '整体认读：日日日 ri ri ri～', exampleWord: '日', exampleEmoji: '☀️', examplePinyin: 'rì' },
  { id: 'py-zi', symbol: 'zi', category: 'whole', mnemonic: '整体认读：字字字 zi zi zi～', exampleWord: '字', exampleEmoji: '✍️', examplePinyin: 'zì' },
  { id: 'py-ci', symbol: 'ci', category: 'whole', mnemonic: '整体认读：词词词 ci ci ci～', exampleWord: '词', exampleEmoji: '📝', examplePinyin: 'cí' },
  { id: 'py-si', symbol: 'si', category: 'whole', mnemonic: '整体认读：四四四 si si si～', exampleWord: '四', exampleEmoji: '4️⃣', examplePinyin: 'sì' },
  { id: 'py-yi', symbol: 'yi', category: 'whole', mnemonic: '整体认读：衣衣衣 yi yi yi～', exampleWord: '一', exampleEmoji: '1️⃣', examplePinyin: 'yī' },
  { id: 'py-wu', symbol: 'wu', category: 'whole', mnemonic: '整体认读：屋屋屋 wu wu wu～', exampleWord: '五', exampleEmoji: '5️⃣', examplePinyin: 'wǔ' },
  { id: 'py-yu', symbol: 'yu', category: 'whole', mnemonic: '整体认读：鱼鱼鱼 yu yu yu～', exampleWord: '鱼', exampleEmoji: '🐟', examplePinyin: 'yú' },
  { id: 'py-ye', symbol: 'ye', category: 'whole', mnemonic: '整体认读：叶叶叶 ye ye ye～', exampleWord: '叶', exampleEmoji: '🍃', examplePinyin: 'yè' },
  { id: 'py-yue', symbol: 'yue', category: 'whole', mnemonic: '整体认读：月月月 yue yue yue～', exampleWord: '月', exampleEmoji: '🌙', examplePinyin: 'yuè' },
  { id: 'py-yuan', symbol: 'yuan', category: 'whole', mnemonic: '整体认读：圆圆圆 yuan yuan yuan～', exampleWord: '圆', exampleEmoji: '⭕', examplePinyin: 'yuán' },
  { id: 'py-yin', symbol: 'yin', category: 'whole', mnemonic: '整体认读：音音音 yin yin yin～', exampleWord: '音', exampleEmoji: '🎵', examplePinyin: 'yīn' },
  { id: 'py-yun', symbol: 'yun', category: 'whole', mnemonic: '整体认读：云云云 yun yun yun～', exampleWord: '云', exampleEmoji: '☁️', examplePinyin: 'yún' },
  { id: 'py-ying', symbol: 'ying', category: 'whole', mnemonic: '整体认读：鹰鹰鹰 ying ying ying～', exampleWord: '鹰', exampleEmoji: '🦅', examplePinyin: 'yīng' },
];

export const ALL_PINYIN: PinyinItem[] = [...INITIALS, ...FINALS, ...WHOLE_SYLLABLES];

export function getPinyinById(id: string): PinyinItem | undefined {
  return ALL_PINYIN.find((p) => p.id === id);
}

export const PINYIN_CATEGORY_LABELS = {
  initial: '声母',
  final: '韵母',
  whole: '整体认读',
} as const;
