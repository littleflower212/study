/** 趣味学习文案（参考洪恩、悟空识字、Super Simple 等启蒙资源风格） */

export const ALPHABET_FUN: Record<string, { funTip: string; story?: string }> = {
  a: { funTip: '张大嘴：Aaa～ 苹果掉下来啦！', story: 'A is for Apple. 啊——好甜！' },
  b: { funTip: '像小鼓：B-b-b！球在蹦蹦跳～', story: 'B is for Ball. 球滚过来啦！' },
  c: { funTip: 'C-c-c～ 小猫悄悄走…喵！', story: 'C is for Cat. 猫咪来报到！' },
  d: { funTip: 'D-d-d～ 小狗摇尾巴，哒哒哒！', story: 'D is for Dog. 汪！我是你的好朋友！' },
  e: { funTip: 'E-e-e～ 鸡蛋咕噜噜滚过来～', story: 'E is for Egg. 早上吃蛋，身体棒棒！' },
  f: { funTip: 'F-f-f～ 小鱼吐泡泡：噗噗噗！', story: 'F is for Fish. 鱼儿水中游～' },
  g: { funTip: 'G-g-g～ 女孩咯咯笑：哈哈哈！', story: 'G is for Girl. 我是快乐小女生！' },
  h: { funTip: 'H-h-h～ 帽子飞起来啦！', story: 'H is for Hat. 戴上帽子变魔术师！' },
  i: { funTip: 'I-i-i～ 冰块好凉：嘶——', story: 'I is for Ice. 夏天吃冰，超爽！' },
  j: { funTip: 'J-j-j～ 果汁咕噜咕噜喝！', story: 'J is for Juice. 咕嘟咕嘟，真好喝！' },
  k: { funTip: 'K-k-k～ 风筝飞上天，呼呼呼！', story: 'K is for Kite. 风筝飞呀飞～' },
  l: { funTip: 'L-l-l～ 狮子一声吼：嗷呜！', story: 'L is for Lion. 我是森林之王！' },
  m: { funTip: 'M-m-m～ 喝牛奶：嗯～好喝！', story: 'M is for Milk. 每天一杯，长高高！' },
  n: { funTip: 'N-n-n～ 摸摸鼻子，阿嚏！', story: 'N is for Nose. 鼻子闻闻，香香的！' },
  o: { funTip: 'O-o-o～ 橙子圆滚滚：哦！', story: 'O is for Orange. 剥开橙子，满手香！' },
  p: { funTip: 'P-p-p～ 钢笔写字：刷刷刷！', story: 'P is for Pen. 我是小小书法家！' },
  q: { funTip: 'Q-q-q～ 女王戴皇冠：酷！', story: 'Q is for Queen. 向女王陛下敬礼！' },
  r: { funTip: 'R-r-r～ 红色像小太阳！', story: 'R is for Red. 红红红，最热情！' },
  s: { funTip: 'S-s-s～ 太阳笑眯眯：嘿嘿～', story: 'S is for Sun. 早安，小太阳！' },
  t: { funTip: 'T-t-t～ 大树摇树叶：沙沙沙！', story: 'T is for Tree. 大树下好乘凉！' },
  u: { funTip: 'U-u-u～ 雨伞打开：哗啦啦！', story: 'U is for Umbrella. 下雨我不怕！' },
  v: { funTip: 'V-v-v～ 面包车嘟嘟开！', story: 'V is for Van. 嘟嘟嘟，出发啦！' },
  w: { funTip: 'W-w-w～ 水水水，咕嘟咕嘟！', story: 'W is for Water. 多喝水，变聪明！' },
  x: { funTip: 'X-x-x～ 盒子里面藏惊喜！', story: 'X is for Box. 打开看看是什么？' },
  y: { funTip: 'Y-y-y～ 黄色像小香蕉！', story: 'Y is for Yellow. 黄黄黄，亮晶晶！' },
  z: { funTip: 'Z-z-z～ 动物园里狮子吼：嗷！', story: 'Z is for Zoo. 看动物，超开心！' },
};

export const PINYIN_FUN: Record<string, { funTip: string }> = {
  'py-b': { funTip: '⚠️ 只读「波～」，嘴唇轻轻碰一下，别读成「爸」哦！' },
  'py-p': { funTip: '像吹蜡烛：噗～ 比 b 更有力，像泼水！' },
  'py-m': { funTip: '闭嘴哼歌：嗯～嗯～ 像摸妈妈的脸～' },
  'py-f': { funTip: '上牙轻咬下唇：ffff～ 像说「发」但轻一点' },
  'py-d': { funTip: '像小鼓敲：得得得～ 舌头抵上颚弹一下' },
  'py-t': { funTip: '像弹舌：特～ 比 d 更清脆，像小雨点' },
  'py-n': { funTip: '鼻音哦：嗯～ 像说「奶奶」的开头' },
  'py-l': { funTip: '舌尖弹上颚：啦啦啦～ 像小铃铛' },
  'py-g': { funTip: '像小鸽子：咯咯咯～ 从喉咙发出' },
  'py-k': { funTip: '像咳嗽：咳咳～ 比 g 更有力！' },
  'py-h': { funTip: '像哈气：哈～哈～ 冬天暖手就这样！' },
  'py-j': { funTip: '像鸡叫：叽～ 嘴巴扁扁的' },
  'py-q': { funTip: '像气球漏气：气～ 送气更多哦' },
  'py-x': { funTip: '像小蛇：嘶～ 牙齿咬在一起' },
  'py-zh': { funTip: '织毛衣：zh-zh-zh～ 舌头卷起来！' },
  'py-ch': { funTip: '吃苹果：ch- 送气！像火车「哧——」' },
  'py-sh': { funTip: '狮子吼：sh- 像说「是」但送气' },
  'py-r': { funTip: '像日历翻页：日～ 舌头卷一卷' },
  'py-z': { funTip: '像打字：滋滋滋～ 平舌，不卷舌！' },
  'py-c': { funTip: '像刺猬：次次次～ 送气的 z' },
  'py-s': { funTip: '像丝线在飘：嘶嘶嘶～' },
  'py-y': { funTip: '像树杈：衣～ 嘴巴咧开笑' },
  'py-w': { funTip: '像屋子：乌～ 嘴巴圆圆的' },
  'py-a': { funTip: '医生看喉咙：啊—— 嘴巴张最大！' },
  'py-o': { funTip: '看到惊喜：哦！ 嘴巴圆圆的' },
  'py-e': { funTip: '看到大鹅：鹅～ 嘴巴扁扁的' },
  'py-i': { funTip: '微笑：衣～ 嘴角向两边拉' },
  'py-u': { funTip: '像乌鸦：乌～ 嘴巴嘟成小圆' },
  'py-v': { funTip: '像小鱼嘴：鱼～ 撅嘴吹口哨' },
  'py-ai': { funTip: '挨在一起：爱～ 从 a 滑到 i' },
  'py-ei': { funTip: '诶？什么？ 从 e 滑到 i' },
  'py-ui': { funTip: '围成圈：围～ 像围围巾' },
  'py-ao': { funTip: '穿棉袄：袄～ 从 a 滑到 o' },
  'py-ou': { funTip: '欧洲旅行：欧～ 从 o 滑到 u' },
  'py-iu': { funTip: '放牛啦：牛～ 从 i 滑到 u' },
  'py-ie': { funTip: '胜利手势：耶～ 从 i 滑到 e' },
  'py-ve': { funTip: '月亮弯弯：月～ 撅嘴 ü 加 e' },
  'py-er': { funTip: '掏耳朵：耳～ 卷舌音，像儿化' },
  'py-an': { funTip: '安心睡觉：安～ a 加 n 鼻音' },
  'py-en': { funTip: '感恩：恩～ 轻轻从喉咙出来' },
  'py-in': { funTip: '听音乐：音～ 从 i 到 n' },
  'py-un': { funTip: '温暖：温～ 从 u 到 n' },
  'py-vn': { funTip: '看云朵：云～ 撅嘴 ü 加 n' },
  'py-ang': { funTip: '昂首挺胸：昂～ 嘴巴张大加 ng' },
  'py-eng': { funTip: '开灯：灯～ e 加 ng 后鼻音' },
  'py-ing': { funTip: '老鹰飞：鹰～ i 加 ng' },
  'py-ong': { funTip: '敲钟：钟～ o 加 ng，嘴巴圆圆的' },
  'py-zhi': { funTip: '🌟 整体认读！不用拼，直接读「知～」' },
  'py-chi': { funTip: '🌟 整体认读！像说「吃」，卷舌哦' },
  'py-shi': { funTip: '🌟 整体认读！像说「十」，卷舌送气' },
  'py-ri': { funTip: '🌟 整体认读！像说「日」' },
  'py-zi': { funTip: '🌟 整体认读！像说「字」，平舌' },
  'py-ci': { funTip: '🌟 整体认读！像说「词」，平舌送气' },
  'py-si': { funTip: '🌟 整体认读！像说「四」，平舌' },
  'py-yi': { funTip: '🌟 整体认读！像说「一」' },
  'py-wu': { funTip: '🌟 整体认读！像说「五」' },
  'py-yu': { funTip: '🌟 整体认读！像说「鱼」，撅嘴' },
  'py-ye': { funTip: '🌟 整体认读！像说「叶」' },
  'py-yue': { funTip: '🌟 整体认读！像说「月」' },
  'py-yuan': { funTip: '🌟 整体认读！像说「圆」' },
  'py-yin': { funTip: '🌟 整体认读！像说「音」' },
  'py-yun': { funTip: '🌟 整体认读！像说「云」' },
  'py-ying': { funTip: '🌟 整体认读！像说「鹰」' },
};

export const WORD_FUN: Record<string, { funTip: string; example?: string; exampleCn?: string }> = {
  'w1-01': { funTip: '见到谁都可以喊！像小喇叭一样～', example: 'Hello! Hello!', exampleCn: '你好你好！（大声喊）' },
  'w1-02': { funTip: '比 hello 更酷更短！', example: 'Hi! Hi! Hi!', exampleCn: '嗨嗨嗨！（挥手）' },
  'w1-03': { funTip: '告别时要挥手哦～', example: 'Bye-bye! See you!', exampleCn: '拜拜！明天见！' },
  'w1-08': { funTip: '书里有好多故事等你发现！', example: 'Wow! A magic book!', exampleCn: '哇！一本魔法书！' },
  'w1-12': { funTip: '书包里藏着零食…不对，是课本！', example: 'My bag is so heavy!', exampleCn: '我的书包好沉呀！（哈哈）' },
  'w1-29': { funTip: '喵喵喵～ 猫咪最傲娇！', example: 'The cat says meow!', exampleCn: '猫咪说：喵～' },
  'w1-30': { funTip: '汪汪汪～ 狗狗摇尾巴！', example: 'The dog says woof!', exampleCn: '狗狗说：汪！' },
  'w1-31': { funTip: '小鸟会飞，你会吗？', example: 'Fly, bird, fly!', exampleCn: '飞吧，小鸟，飞吧！' },
  'w1-46': { funTip: 'Good = 好！ 竖大拇指！', example: 'Good job! High five!', exampleCn: '做得好！击掌！' },
  'w1-54': { funTip: '朋友就是一起分享零食的人～', example: 'You are my best friend!', exampleCn: '你是我最好的朋友！' },
  'w1-62': { funTip: '🎂 生日蛋糕，先许愿再偷吃！', example: 'Yummy cake! Happy birthday!', exampleCn: '蛋糕好好吃！生日快乐！' },
  'w1-70': { funTip: '开心就要笑出来：哈哈哈！', example: 'I am so happy! Ha ha ha!', exampleCn: '我超开心！哈哈哈！' },
  'w1-74': { funTip: 'Play play play！ 玩是最重要的事！', example: 'Let\'s play hide and seek!', exampleCn: '我们来玩捉迷藏吧！' },
  'w1-79': { funTip: '读书像探险，每页都有新发现！', example: 'Once upon a time…', exampleCn: '从前有一个…（故事开始啦）' },
};

export const SENTENCE_FUN: Record<string, string> = {
  's1-01': '👋 像小主持人一样，大声自我介绍！',
  's1-06': '关心朋友时要微笑哦～',
  's1-11': '说 cute 的时候摸摸小猫头～',
  's1-14': '喊口令时要像运动员：预备——跑！',
  's1-16': '说完给爸爸妈妈一个大拥抱！',
};

export function getWordFun(id: string) {
  return WORD_FUN[id];
}

export function getAlphabetFun(id: string) {
  return ALPHABET_FUN[id];
}

export function getPinyinFun(id: string) {
  return PINYIN_FUN[id];
}

export function getSentenceFun(id: string) {
  return SENTENCE_FUN[id];
}
