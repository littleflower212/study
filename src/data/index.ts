import type { Word, Sentence } from '../types';
import { GRADE1_WORDS } from './words/grade1';
import { GRADE1_SENTENCES } from './sentences/grade1';

function makeWords(grade: number, items: [string, string, string, string][]): Word[] {
  const stage = grade <= 6 ? 'elementary' : grade <= 9 ? 'middle' : 'high';
  return items.map(([word, phonetic, meaning, emoji], i) => ({
    id: `w${grade}-${String(i + 1).padStart(2, '0')}`,
    word,
    phonetic,
    meaning,
    example: `I know the word "${word}".`,
    exampleCn: `我知道单词"${meaning}"。`,
    grade,
    stage,
    emoji,
  }));
}

export const GRADE2_WORDS = makeWords(2, [
  ['father', '/ˈfɑːðə/', '父亲', '👨'], ['mother', '/ˈmʌðə/', '母亲', '👩'],
  ['brother', '/ˈbrʌðə/', '兄弟', '👦'], ['sister', '/ˈsɪstə/', '姐妹', '👧'],
  ['family', '/ˈfæməli/', '家庭', '👨‍👩‍👧'], ['home', '/həʊm/', '家', '🏠'],
  ['room', '/ruːm/', '房间', '🚪'], ['bed', '/bed/', '床', '🛏️'],
  ['toy', '/tɔɪ/', '玩具', '🧸'], ['ball', '/bɔːl/', '球', '⚽'],
  ['car', '/kɑː/', '汽车', '🚗'], ['bus', '/bʌs/', '公交车', '🚌'],
  ['bike', '/baɪk/', '自行车', '🚲'], ['plane', '/pleɪn/', '飞机', '✈️'],
  ['ship', '/ʃɪp/', '船', '🚢'], ['train', '/treɪn/', '火车', '🚂'],
  ['zoo', '/zuː/', '动物园', '🦁'], ['park', '/pɑːk/', '公园', '🌳'],
  ['shop', '/ʃɒp/', '商店', '🏪'], ['hospital', '/ˈhɒspɪtl/', '医院', '🏥'],
  ['library', '/ˈlaɪbrəri/', '图书馆', '📚'], ['farm', '/fɑːm/', '农场', '🌾'],
  ['cow', '/kaʊ/', '牛', '🐄'], ['pig', '/pɪɡ/', '猪', '🐷'],
  ['duck', '/dʌk/', '鸭子', '🦆'], ['chicken', '/ˈtʃɪkɪn/', '鸡', '🐔'],
  ['horse', '/hɔːs/', '马', '🐴'], ['sheep', '/ʃiːp/', '羊', '🐑'],
  ['monkey', '/ˈmʌŋki/', '猴子', '🐒'], ['elephant', '/ˈelɪfənt/', '大象', '🐘'],
  ['tiger', '/ˈtaɪɡə/', '老虎', '🐯'], ['lion', '/ˈlaɪən/', '狮子', '🦁'],
  ['bear', '/beə/', '熊', '🐻'], ['rabbit', '/ˈræbɪt/', '兔子', '🐰'],
  ['mouse', '/maʊs/', '老鼠', '🐭'], ['frog', '/frɒɡ/', '青蛙', '🐸'],
  ['snake', '/sneɪk/', '蛇', '🐍'], ['butterfly', '/ˈbʌtəflaɪ/', '蝴蝶', '🦋'],
  ['bee', '/biː/', '蜜蜂', '🐝'], ['ant', '/ænt/', '蚂蚁', '🐜'],
  ['orange', '/ˈɒrɪndʒ/', '橙子', '🍊'], ['grape', '/ɡreɪp/', '葡萄', '🍇'],
  ['watermelon', '/ˈwɔːtəmelən/', '西瓜', '🍉'], ['peach', '/piːtʃ/', '桃子', '🍑'],
  ['pear', '/peə/', '梨', '🍐'], ['strawberry', '/ˈstrɔːbəri/', '草莓', '🍓'],
  ['juice', '/dʒuːs/', '果汁', '🧃'], ['tea', '/tiː/', '茶', '🍵'],
  ['coffee', '/ˈkɒfi/', '咖啡', '☕'], ['soup', '/suːp/', '汤', '🍲'],
  ['noodle', '/ˈnuːdl/', '面条', '🍜'], ['meat', '/miːt/', '肉', '🥩'],
  ['fish', '/fɪʃ/', '鱼肉', '🐟'], ['vegetable', '/ˈvedʒtəbl/', '蔬菜', '🥬'],
  ['potato', '/pəˈteɪtəʊ/', '土豆', '🥔'], ['tomato', '/təˈmɑːtəʊ/', '番茄', '🍅'],
  ['hot', '/hɒt/', '热的', '🔥'], ['cold', '/kəʊld/', '冷的', '❄️'],
  ['warm', '/wɔːm/', '温暖的', '☀️'], ['cool', '/kuːl/', '凉爽的', '🌬️'],
  ['new', '/njuː/', '新的', '✨'], ['old', '/əʊld/', '旧的', '📦'],
  ['long', '/lɒŋ/', '长的', '📏'], ['short', '/ʃɔːt/', '短的', '📐'],
  ['tall', '/tɔːl/', '高的', '🏗️'], ['fat', '/fæt/', '胖的', '🐷'],
  ['thin', '/θɪn/', '瘦的', '🥢'], ['clean', '/kliːn/', '干净的', '✨'],
  ['dirty', '/ˈdɜːti/', '脏的', '💩'], ['open', '/ˈəʊpən/', '打开', '📂'],
  ['close', '/kləʊz/', '关闭', '📁'], ['sit', '/sɪt/', '坐', '🪑'],
  ['stand', '/stænd/', '站', '🧍'], ['walk', '/wɔːk/', '走', '🚶'],
  ['swim', '/swɪm/', '游泳', '🏊'], ['fly', '/flaɪ/', '飞', '🕊️'],
  ['eat', '/iːt/', '吃', '🍽️'], ['drink', '/drɪŋk/', '喝', '🥤'],
  ['sleep', '/sliːp/', '睡觉', '😴'], ['wake', '/weɪk/', '醒来', '⏰'],
  ['wash', '/wɒʃ/', '洗', '🧼'], ['brush', '/brʌʃ/', '刷', '🪥'],
  ['wear', '/weə/', '穿', '👕'], ['put', '/pʊt/', '放', '📥'],
  ['take', '/teɪk/', '拿', '🤲'], ['give', '/ɡɪv/', '给', '🎁'],
  ['see', '/siː/', '看', '👀'], ['hear', '/hɪə/', '听', '👂'],
  ['smell', '/smel/', '闻', '👃'], ['taste', '/teɪst/', '尝', '👅'],
  ['feel', '/fiːl/', '感觉', '🤗'], ['think', '/θɪŋk/', '想', '💭'],
  ['know', '/nəʊ/', '知道', '💡'], ['want', '/wɒnt/', '想要', '🙏'],
  ['need', '/niːd/', '需要', '📌'], ['help', '/help/', '帮助', '🆘'],
  ['work', '/wɜːk/', '工作', '💼'], ['study', '/ˈstʌdi/', '学习', '📖'],
  ['draw', '/drɔː/', '画', '🎨'], ['color', '/ˈkʌlə/', '涂色', '🖍️'],
  ['listen', '/ˈlɪsn/', '听', '🎧'], ['speak', '/spiːk/', '说', '🗣️'],
  ['ask', '/ɑːsk/', '问', '❓'], ['answer', '/ˈɑːnsə/', '回答', '💬'],
  ['find', '/faɪnd/', '找到', '🔍'], ['look', '/lʊk/', '看', '👁️'],
  ['come', '/kʌm/', '来', '➡️'], ['go', '/ɡəʊ/', '去', '⬅️'],
  ['stop', '/stɒp/', '停', '🛑'], ['wait', '/weɪt/', '等', '⏳'],
  ['start', '/stɑːt/', '开始', '▶️'], ['finish', '/ˈfɪnɪʃ/', '完成', '✅'],
  ['begin', '/bɪˈɡɪn/', '开始', '🚀'], ['end', '/end/', '结束', '🏁'],
  ['today', '/təˈdeɪ/', '今天', '📅'], ['tomorrow', '/təˈmɒrəʊ/', '明天', '🌅'],
  ['yesterday', '/ˈjestədeɪ/', '昨天', '📆'], ['week', '/wiːk/', '星期', '📅'],
  ['month', '/mʌnθ/', '月', '🗓️'], ['year', '/jɪə/', '年', '🎊'],
  ['spring', '/sprɪŋ/', '春天', '🌸'], ['summer', '/ˈsʌmə/', '夏天', '☀️'],
  ['autumn', '/ˈɔːtəm/', '秋天', '🍂'], ['winter', '/ˈwɪntə/', '冬天', '❄️'],
  ['weather', '/ˈweðə/', '天气', '🌤️'], ['rain', '/reɪn/', '雨', '🌧️'],
  ['snow', '/snəʊ/', '雪', '❄️'], ['wind', '/wɪnd/', '风', '💨'],
  ['cloud', '/klaʊd/', '云', '☁️'], ['sky', '/skaɪ/', '天空', '🌌'],
  ['river', '/ˈrɪvə/', '河', '🏞️'], ['lake', '/leɪk/', '湖', '🏞️'],
  ['sea', '/siː/', '海', '🌊'], ['mountain', '/ˈmaʊntən/', '山', '⛰️'],
  ['grass', '/ɡrɑːs/', '草', '🌿'], ['leaf', '/liːf/', '叶子', '🍃'],
  ['stone', '/stəʊn/', '石头', '🪨'], ['sand', '/sænd/', '沙子', '🏖️'],
  ['fire', '/ˈfaɪə/', '火', '🔥'], ['light', '/laɪt/', '光', '💡'],
  ['dark', '/dɑːk/', '黑暗', '🌑'], ['bright', '/braɪt/', '明亮', '✨'],
  ['loud', '/laʊd/', '大声', '🔊'], ['quiet', '/ˈkwaɪət/', '安静', '🤫'],
  ['fast', '/fɑːst/', '快', '⚡'], ['slow', '/sləʊ/', '慢', '🐢'],
  ['easy', '/ˈiːzi/', '容易', '😊'], ['hard', '/hɑːd/', '困难', '😤'],
  ['right', '/raɪt/', '对的', '✅'], ['wrong', '/rɒŋ/', '错的', '❌'],
  ['beautiful', '/ˈbjuːtɪfl/', '美丽的', '🌺'], ['ugly', '/ˈʌɡli/', '丑的', '😖'],
  ['funny', '/ˈfʌni/', '有趣的', '😄'], ['boring', '/ˈbɔːrɪŋ/', '无聊的', '😴'],
]);

export const ALL_WORDS: Word[] = [
  ...GRADE1_WORDS,
  ...GRADE2_WORDS,
];

export const ALL_SENTENCES: Sentence[] = [
  ...GRADE1_SENTENCES,
];

export function getWordsByGrade(grade: number): Word[] {
  return ALL_WORDS.filter((w) => w.grade === grade);
}

export function getSentencesByGrade(grade: number): Sentence[] {
  return ALL_SENTENCES.filter((s) => s.grade === grade);
}

export function getWordById(id: string): Word | undefined {
  return ALL_WORDS.find((w) => w.id === id);
}
