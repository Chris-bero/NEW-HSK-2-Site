export type ConfusableCategory = 'visual-phonetic' | 'grammar-trap';

export interface ConfusableItem {
  hanzi: string;
  pinyin: string;
  meaningAr: string;
  hintAr?: string;
  audioText?: string;
}

export interface ConfusableExample {
  hanzi: string;
  pinyin: string;
  arabic: string;
}

export interface ConfusableGroup {
  id: string;
  number: number;
  category: ConfusableCategory;
  titleAr: string;
  chapterRef: string;
  items: ConfusableItem[];
  trapTipAr: string;
  examples: ConfusableExample[];
}

export interface ConfusableQuizQuestion {
  id: string;
  category: ConfusableCategory;
  promptZh: string;
  promptPinyin: string;
  promptAr: string;
  options: { hanzi: string; pinyin: string }[];
  correctIndex: number;
  explanationAr: string;
}

export const CONFUSABLE_GROUPS_DATA: ConfusableGroup[] = [
  // =========================================================================
  // Part 1: Visual & Phonetic Confusables (10 HSK 2 3.0 Groups)
  // =========================================================================
  {
    id: 'vis-1',
    number: 1,
    category: 'visual-phonetic',
    titleAr: '进 (enter) vs. 近 (near)',
    chapterRef: 'Chapters 4, 5, 9, 11',
    items: [
      { hanzi: '进', pinyin: 'jìn', meaningAr: 'to enter / go in', hintAr: 'Inside component is 井 (well) — step into a place' },
      { hanzi: '近', pinyin: 'jìn', meaningAr: 'near / close', hintAr: 'Inside component is 斤 (axe) — distance near/close' },
    ],
    trapTipAr:
      'Identical pronunciation (jìn, 4th tone) and the same walking radical 辶! Look inside: 进 has 井 ("enter": 进来, 进去), while 近 has 斤 ("near": 离家很近).',
    examples: [
      { hanzi: '外面太冷了，你快进来吧。', pinyin: 'Wàimiàn tài lěng le, nǐ kuài jìnlái ba.', arabic: "It's too cold outside; hurry and come inside." },
      { hanzi: '这里离家很近，还是走路吧。', pinyin: 'Zhèlǐ lí jiā hěn jìn, háishi zǒulù ba.', arabic: "Here is very close to home—let's walk instead." },
    ],
  },
  {
    id: 'vis-2',
    number: 2,
    category: 'visual-phonetic',
    titleAr: '晴 (sunny) vs. 睛 (eye in 眼睛)',
    chapterRef: 'Chapters 12 & 14',
    items: [
      { hanzi: '晴', pinyin: 'qíng', meaningAr: 'sunny / clear', hintAr: 'Left radical 日 (sun) → sunny weather' },
      { hanzi: '睛', pinyin: 'jīng', meaningAr: 'eyeball (眼睛 eye)', hintAr: 'Left radical 目 (eye) → part of 眼睛 (yǎnjing)' },
    ],
    trapTipAr:
      'Both share the right side 青, but the left radical reveals the meaning immediately: 日 (sun, 2 bars) = 晴 (sunny sky); 目 (eye, 3 bars) = 睛 (眼睛 eyes).',
    examples: [
      { hanzi: '北京这几天虽然是晴天，但是有点儿冷。', pinyin: 'Běijīng zhè jǐ tiān suīrán shì qíngtiān, dànshì yǒudiǎnr lěng.', arabic: "Although it's been sunny in Beijing these days, it's a bit cold." },
      { hanzi: '那个小女孩儿的眼睛大大的。', pinyin: 'Nàge xiǎo nǚháir de yǎnjing dàdà de.', arabic: 'That little girl has big eyes.' },
    ],
  },
  {
    id: 'vis-3',
    number: 3,
    category: 'visual-phonetic',
    titleAr: '忘 (forget) vs. 忙 (busy)',
    chapterRef: 'Chapters 1, 6, 8',
    items: [
      { hanzi: '忘', pinyin: 'wàng', meaningAr: 'to forget', hintAr: '亡 on top + 心 (heart) at the bottom — gone from the heart' },
      { hanzi: '忙', pinyin: 'máng', meaningAr: 'busy', hintAr: '忄 (heart) on the left + 亡 on the right (帮忙 help)' },
    ],
    trapTipAr:
      'Both combine 亡 and the heart radical! Top-to-bottom (亡 over 心) is 忘 (forget); left-to-right (忄 beside 亡) is 忙 (busy / 帮忙 help).',
    examples: [
      { hanzi: '你不说，我还真忘了。', pinyin: 'Nǐ bù shuō, wǒ hái zhēn wàng le.', arabic: "If you hadn't mentioned it, I really would have forgotten." },
      { hanzi: '我这几天都不忙，有事就找我帮忙。', pinyin: 'Wǒ zhè jǐ tiān dōu bù máng, yǒushì jiù zhǎo wǒ bāngmáng.', arabic: "I'm not busy these days; come ask me for help if you need anything." },
    ],
  },
  {
    id: 'vis-4',
    number: 4,
    category: 'visual-phonetic',
    titleAr: '快 (fast / hurry) vs. 块 (piece / yuan)',
    chapterRef: 'Chapters 5, 8, 10',
    items: [
      { hanzi: '快', pinyin: 'kuài', meaningAr: 'fast / quick / happy', hintAr: 'Left radical 忄 (heart) → 快乐, 快要, 快下来' },
      { hanzi: '块', pinyin: 'kuài', meaningAr: 'piece / watch / yuan', hintAr: 'Left radical 土 (earth) → 两块手表, 十块钱' },
    ],
    trapTipAr:
      'Identical sound kuài! Check the left radical: 忄 (heart/feeling) is 快 (fast/happy/soon); 土 (earth/solid lump) is 块 (measure word for watches, cake pieces, and yuan).',
    examples: [
      { hanzi: '时间过得真快啊！新年就要到了。', pinyin: 'Shíjiān guò de zhēn kuài a! Xīnnián jiùyào dào le.', arabic: 'Time passes so fast! The New Year is about to arrive.' },
      { hanzi: '你看，这两块手表怎么样？', pinyin: 'Nǐ kàn, zhè liǎng kuài shǒubiǎo zěnmeyàng?', arabic: 'Look, how do these two wristwatches look?' },
    ],
  },
  {
    id: 'vis-5',
    number: 5,
    category: 'visual-phonetic',
    titleAr: '往 (towards) vs. 住 (live / stay)',
    chapterRef: 'Chapter 7',
    items: [
      { hanzi: '往', pinyin: 'wǎng', meaningAr: 'towards / go', hintAr: 'Double-person step radical 彳 (movement) + 主' },
      { hanzi: '住', pinyin: 'zhù', meaningAr: 'to live / stay', hintAr: 'Single-person radical 亻 + 主 (host)' },
    ],
    trapTipAr:
      'Both have 主 on the right. Two strokes on the left (彳 = walking/direction) make 往 (wǎng, towards: 往外跑); one stroke (亻 = person) makes 住 (zhù, live/stay).',
    examples: [
      { hanzi: '你怎么一下课就往外跑？', pinyin: 'Nǐ zěnme yí xiàkè jiù wǎng wài pǎo?', arabic: 'Why did you run outside right after class ended?' },
      { hanzi: '我爷爷奶奶住在前面那个楼。', pinyin: 'Wǒ yéye nǎinai zhù zài qiánmiàn nàge lóu.', arabic: 'My grandparents live in that building in front.' },
    ],
  },
  {
    id: 'vis-6',
    number: 6,
    category: 'visual-phonetic',
    titleAr: '左 (left) vs. 右 (right)',
    chapterRef: 'Chapter 8',
    items: [
      { hanzi: '左', pinyin: 'zuǒ', meaningAr: 'left (左边)', hintAr: 'Bottom component is 工 (work)' },
      { hanzi: '右', pinyin: 'yòu', meaningAr: 'right (右边)', hintAr: 'Bottom component is 口 (mouth — eat with right hand)' },
    ],
    trapTipAr:
      'Classic memory trick: 右 (right) has 口 (mouth) at the bottom — think "right hand brings food to the mouth"; 左 (left) has 工 at the bottom.',
    examples: [
      { hanzi: '我也觉得左边的比右边的好看。', pinyin: 'Wǒ yě juéde zuǒbian de bǐ yòubian de hǎokàn.', arabic: 'I also think the one on the left looks better than the one on the right.' },
      { hanzi: '饭馆在车站左边，药店在右边。', pinyin: 'Fànguǎn zài chēzhàn zuǒbian, yàodiàn zài yòubian.', arabic: 'The restaurant is on the left of the station, and the pharmacy is on the right.' },
    ],
  },
  {
    id: 'vis-7',
    number: 7,
    category: 'visual-phonetic',
    titleAr: '完 (finish) vs. 玩 (play / have fun)',
    chapterRef: 'Chapter 3',
    items: [
      { hanzi: '完', pinyin: 'wán', meaningAr: 'to finish / complete', hintAr: 'Roof radical 宀 over 元 — result complement (做完, 考完)' },
      { hanzi: '玩', pinyin: 'wán', meaningAr: 'to play / hang out', hintAr: 'Jade radical 王 beside 元 — 出去玩, 来玩' },
    ],
    trapTipAr:
      'Both are pronounced wán (2nd tone) and contain 元! 完 (under a roof 宀) means "finished/complete" (没做完), while 玩 (with jade 王) means "play/have fun" (一起出去玩).',
    examples: [
      { hanzi: '工作太多了，下班的时候没做完。', pinyin: 'Gōngzuò tài duō le, xiàbān de shíhou méi zuò wán.', arabic: "There was too much work, and I didn't finish it when I got off work." },
      { hanzi: '好啊，我也很想一起出去玩。', pinyin: 'Hǎo a, wǒ yě hěn xiǎng yìqǐ chūqù wán.', arabic: 'Sounds great—I really want to go out and have fun together too.' },
    ],
  },
  {
    id: 'vis-8',
    number: 8,
    category: 'visual-phonetic',
    titleAr: '跑 (run) vs. 包 (bag / wrap)',
    chapterRef: 'Chapters 7 & 14',
    items: [
      { hanzi: '跑', pinyin: 'pǎo', meaningAr: 'to run (跑步)', hintAr: 'Left radical 足 (foot) + 包 → run with feet' },
      { hanzi: '包', pinyin: 'bāo', meaningAr: 'bag / schoolbag (书包)', hintAr: 'Standalone character — bag / wrap' },
    ],
    trapTipAr:
      '包 (bāo) is the phonetic base; adding 足 (foot radical) on the left turns it into 跑 (pǎo, to run). Remember 书包 (schoolbag) vs. 跑步 (jogging/running).',
    examples: [
      { hanzi: '我从小就经常跟爸爸跑步。', pinyin: 'Wǒ cóngxiǎo jiù jīngcháng gēn bàba pǎobù.', arabic: 'I have often gone running with Dad since childhood.' },
      { hanzi: '那个人手里还拿着一个黑色的包。', pinyin: 'Nàge rén shǒulǐ hái názhe yí gè hēisè de bāo.', arabic: 'That person is also holding a black bag in their hand.' },
    ],
  },
  {
    id: 'vis-9',
    number: 9,
    category: 'visual-phonetic',
    titleAr: 'Polysemous Words: 花 (spend vs. flower) & 站 (station vs. stand)',
    chapterRef: 'Chapters 2, 8, 12, 13, 14',
    items: [
      { hanzi: '花', pinyin: 'huā', meaningAr: 'v. spend (money/time) / n. flower', hintAr: 'Ch. 8: 花钱 / Ch. 13: 送给她花' },
      { hanzi: '站', pinyin: 'zhàn', meaningAr: 'n. station/stop / v. stand', hintAr: 'Ch. 12: 地铁站 / Ch. 14: 站着一个人' },
    ],
    trapTipAr:
      'HSK 2 tests words that act as both nouns and verbs! Read the context: 买花 / 花店 = flower (noun), 花时间 / 花钱 = spend (verb); 车站 / 地铁站 = station (noun), 站着 = standing (verb).',
    examples: [
      { hanzi: '王老师喜欢花，我花了一百块钱给她买花。', pinyin: 'Wáng lǎoshī xǐhuan huā, wǒ huā le yìbǎi kuài qián gěi tā mǎi huā.', arabic: 'Teacher Wang likes flowers; I spent 100 yuan buying flowers for her.' },
      { hanzi: '地铁站门口站着很多学生。', pinyin: 'Dìtiězhàn ménkǒu zhànzhe hěn duō xuésheng.', arabic: 'Many students are standing at the subway station entrance.' },
    ],
  },
  {
    id: 'vis-10',
    number: 10,
    category: 'visual-phonetic',
    titleAr: 'Polysemous Words: 笔 (pen vs. stroke) & 过 (experience vs. celebrate)',
    chapterRef: 'Chapters 4, 6, 10, 13, 14',
    items: [
      { hanzi: '笔', pinyin: 'bǐ', meaningAr: 'n. pen / m. character stroke', hintAr: 'Ch. 10: 笔在桌子上 / Ch. 13: 写几笔' },
      { hanzi: '过', pinyin: 'guo / guò', meaningAr: 'part. have done / v. spend, celebrate', hintAr: 'Ch. 4: 来过 / Ch. 6 & 14: 过生日, 过年' },
    ],
    trapTipAr:
      'Check sentence position! After a verb, 过 (neutral guo) marks past experience (去过中国); before a holiday/birthday, 过 (4th tone guò) is a verb meaning "celebrate" (过生日, 过年).',
    examples: [
      { hanzi: '桌子上有一支笔，这个字一共六笔。', pinyin: 'Zhuōzi shàng yǒu yì zhī bǐ, zhège zì yígòng liù bǐ.', arabic: 'There is a pen on the desk, and this character has six strokes in total.' },
      { hanzi: '我来过北京，也在北京过过年。', pinyin: 'Wǒ lái guo Běijīng, yě zài Běijīng guò guo nián.', arabic: 'I have been to Beijing and have also celebrated the New Year in Beijing.' },
    ],
  },

  // =========================================================================
  // Part 2: Core HSK 2 3.0 Grammar & Usage Traps (10 Exam Traps)
  // =========================================================================
  {
    id: 'gram-1',
    number: 11,
    category: 'grammar-trap',
    titleAr: 'Aspect Trio: 了 (completed) vs. 过 (experience) vs. 着 (ongoing state)',
    chapterRef: 'Chapters 4, 11, 14',
    items: [
      { hanzi: '了', pinyin: 'le', meaningAr: 'completed action / change of state', hintAr: 'Negate with 没 (drop 了): 没买' },
      { hanzi: '过', pinyin: 'guo', meaningAr: 'past experience ("have ever")', hintAr: 'Negate with 没 + V + 过 (KEEP 过!): 没去过' },
      { hanzi: '着', pinyin: 'zhe', meaningAr: 'sustained posture / ongoing state', hintAr: '坐着, 站着, 穿着, 下着雪' },
    ],
    trapTipAr:
      'Biggest HSK 2 aspect trap: Never drop 过 when negating experience (say 没来过, NOT *没来 if meaning "never been"). Use 着 for static postures/background states (门开着, 手里拿着包).',
    examples: [
      { hanzi: '我没来过这家商场，今天第一次来。', pinyin: 'Wǒ méi lái guo zhè jiā shāngchǎng, jīntiān dì-yī cì lái.', arabic: "I've never been to this mall; today is my first time." },
      { hanzi: '外面正下着雪，你在这儿坐着休息吧。', pinyin: 'Wàimiàn zhèng xiàzhe xuě, nǐ zài zhèr zuòzhe xiūxi ba.', arabic: "It's snowing outside; sit here and rest." },
    ],
  },
  {
    id: 'gram-2',
    number: 12,
    category: 'grammar-trap',
    titleAr: 'Comparison Trap: 比 vs. 没有……那么 (and NO 很 after 比!)',
    chapterRef: 'Chapters 8, 9, 12',
    items: [
      { hanzi: '比', pinyin: 'bǐ', meaningAr: 'A 比 B + Adj (+ 多了/一点儿)', hintAr: 'NEVER use 很/非常 directly with 比!' },
      { hanzi: '没有', pinyin: 'méiyǒu', meaningAr: 'A 没有 B + (那么) + Adj', hintAr: 'Means "A is not as [Adj] as B"' },
    ],
    trapTipAr:
      'Never write *这里比北京很冷 (WRONG)! Use 这里比北京冷多了 ("much colder") or 更冷 ("even colder"). For "not as tall as", use 没有……那么高.',
    examples: [
      { hanzi: '我这里比北京冷多了。', pinyin: 'Wǒ zhèlǐ bǐ Běijīng lěng duō le.', arabic: 'It is much colder here than in Beijing.' },
      { hanzi: '儿子的个子没有他那么高。', pinyin: 'Érzi de gèzi méiyǒu tā nàme gāo.', arabic: "Our son isn't as tall as him." },
    ],
  },
  {
    id: 'gram-3',
    number: 13,
    category: 'grammar-trap',
    titleAr: 'The Three "de" Particles: 的 vs. 地 vs. 得',
    chapterRef: 'Chapters 6 & 7',
    items: [
      { hanzi: '的', pinyin: 'de', meaningAr: 'Modifier + 的 + Noun', hintAr: 'Before NOUNS (红色的裤子)' },
      { hanzi: '地', pinyin: 'de', meaningAr: 'Adverbial + 地 + Verb', hintAr: 'Before VERBS (高兴地打开)' },
      { hanzi: '得', pinyin: 'de', meaningAr: 'Verb + 得 + Complement', hintAr: 'AFTER verbs (篮球打得很好)' },
    ],
    trapTipAr:
      'Check what comes right AFTER the blank! Noun → 的; Action Verb → 地; Degree/Evaluation (很好, 很慢, 很快) → 得 (placed after the verb, never after an object!).',
    examples: [
      { hanzi: '他篮球打得很好，跑得也很快。', pinyin: 'Tā lánqiú dǎ de hěn hǎo, pǎo de yě hěn kuài.', arabic: 'He plays basketball very well and also runs very fast.' },
      { hanzi: '她高兴地打开了大大的生日礼物。', pinyin: 'Tā gāoxìng de dǎkāi le dàdà de shēngrì lǐwù.', arabic: 'She happily opened the big birthday present.' },
    ],
  },
  {
    id: 'gram-4',
    number: 14,
    category: 'grammar-trap',
    titleAr: 'Conjunction Pairs: 虽然……但是 vs. 因为……所以',
    chapterRef: 'Chapters 4, 8, 12, 15',
    items: [
      { hanzi: '虽然……但是', pinyin: 'suīrán ... dànshì', meaningAr: 'although ... (but)', hintAr: 'Contrast / concession' },
      { hanzi: '因为……所以', pinyin: 'yīnwèi ... suǒyǐ', meaningAr: 'because ... (so)', hintAr: 'Cause and effect' },
    ],
    trapTipAr:
      'In Chinese, BOTH parts of each pair are used together! Never cross-pair them (*虽然……所以 or *因为……但是 are always wrong).',
    examples: [
      { hanzi: '虽然去过一次，但是很想再去一次。', pinyin: 'Suīrán qù guo yí cì, dànshì hěn xiǎng zài qù yí cì.', arabic: "Although I've been once, I really want to go again." },
      { hanzi: '因为外面正下着雪，所以我们少出去吧。', pinyin: 'Yīnwèi wàimiàn zhèng xiàzhe xuě, suǒyǐ wǒmen shǎo chūqù ba.', arabic: "Because it's snowing outside, let's go out less." },
    ],
  },
  {
    id: 'gram-5',
    number: 15,
    category: 'grammar-trap',
    titleAr: '还是 (choice question / suggestion) vs. 或者 (statement "or")',
    chapterRef: 'Chapters 2, 9, 10',
    items: [
      { hanzi: '还是', pinyin: 'háishi', meaningAr: 'or (in questions) / had better (with 吧)', hintAr: 'NEVER add 吗 at the end of a 还是 question!' },
      { hanzi: '或者', pinyin: 'huòzhě', meaningAr: 'or (in statements)', hintAr: 'Used in non-question statements' },
    ],
    trapTipAr:
      'Two traps in one: (1) Use 还是 for questions (您准备还是我准备？) and 或者 for statements (喝茶或者喝咖啡都可以). (2) Never put 吗 after a 还是 question!',
    examples: [
      { hanzi: '妈妈，是您准备考试还是我准备考试？', pinyin: 'Māma, shì nín zhǔnbèi kǎoshì háishi wǒ zhǔnbèi kǎoshì?', arabic: 'Mom, is it you preparing for the exam or me?' },
      { hanzi: '这里离家很近，我们还是走路吧。', pinyin: 'Zhèlǐ lí jiā hěn jìn, wǒmen háishi zǒulù ba.', arabic: "Here is close to home; let's walk instead." },
    ],
  },
  {
    id: 'gram-6',
    number: 16,
    category: 'grammar-trap',
    titleAr: 'Imminent Future: 快要……了 vs. 就要……了',
    chapterRef: 'Chapters 10, 13, 14, 15',
    items: [
      { hanzi: '快要……了', pinyin: 'kuàiyào ... le', meaningAr: 'about to / almost (NO exact time word)', hintAr: '饭菜快要做好了' },
      { hanzi: '就要……了', pinyin: 'jiùyào ... le', meaningAr: 'about to (WORKS with exact time words)', hintAr: '明天就要考试了 / 新年就要到了' },
    ],
    trapTipAr:
      'High-frequency exam trap: If the sentence names a specific time (明天, 下周, 八点), you MUST use 就要……了 — NEVER *明天快要考试了!',
    examples: [
      { hanzi: '饭菜快要做好了，快去洗手吧。', pinyin: 'Fàncài kuàiyào zuò hǎo le, kuài qù xǐshǒu ba.', arabic: 'The meal is almost ready; hurry and wash your hands.' },
      { hanzi: '明天就要考试了，我在看书呢。', pinyin: 'Míngtiān jiùyào kǎoshì le, wǒ zài kànshū ne.', arabic: "The exam is tomorrow, so I'm reviewing right now." },
    ],
  },
  {
    id: 'gram-7',
    number: 17,
    category: 'grammar-trap',
    titleAr: 'Spatial Prepositions: 从 (from) vs. 离 (distance) vs. 往 (towards)',
    chapterRef: 'Chapters 7 & 9',
    items: [
      { hanzi: '从', pinyin: 'cóng', meaningAr: 'from (origin / starting point)', hintAr: '从北京回来, 从小' },
      { hanzi: '离', pinyin: 'lí', meaningAr: 'away from (distance)', hintAr: 'A 离 B 很远 / 很近' },
      { hanzi: '往', pinyin: 'wǎng', meaningAr: 'towards (direction)', hintAr: '往外跑, 往前走' },
    ],
    trapTipAr:
      'Never use 从 for distance between two places! Say 咖啡店离这儿有点儿远 (distance → 离), 从北京回来 (origin → 从), 往外跑 (direction → 往).',
    examples: [
      { hanzi: '安妮昨天下午从北京回来了。', pinyin: 'Ānnī zuótiān xiàwǔ cóng Běijīng huílái le.', arabic: 'Annie came back from Beijing yesterday afternoon.' },
      { hanzi: '咖啡店离这儿有点儿远，但地铁站很近。', pinyin: 'Kāfēidiàn lí zhèr yǒudiǎnr yuǎn, dàn dìtiězhàn hěn jìn.', arabic: 'The coffee shop is a bit far from here, but the subway station is very close.' },
    ],
  },
  {
    id: 'gram-8',
    number: 18,
    category: 'grammar-trap',
    titleAr: 'Directional Complements: 来 (towards speaker) vs. 去 (away)',
    chapterRef: 'Chapters 3, 4, 5',
    items: [
      { hanzi: '上来 / 下来 / 进来', pinyin: 'shànglái / xiàlái / jìnlái', meaningAr: 'come up / come down / come in', hintAr: 'Movement TOWARDS the speaker' },
      { hanzi: '上去 / 下去 / 进去', pinyin: 'shàngqù / xiàqù / jìnqù', meaningAr: 'go up / go down / go in', hintAr: 'Movement AWAY from the speaker' },
    ],
    trapTipAr:
      'Perspective matters! A person standing downstairs says 快下来吧 ("come down to me") and 我不上去了 ("I am not going up away from here").',
    examples: [
      { hanzi: '你快下来吧，我就在下面等你。', pinyin: 'Nǐ kuài xiàlái ba, wǒ jiù zài xiàmiàn děng nǐ.', arabic: "Hurry and come down; I'm waiting for you downstairs." },
      { hanzi: '这家商场是新开的，我们进去看看吧。', pinyin: 'Zhè jiā shāngchǎng shì xīn kāi de, wǒmen jìnqù kànkan ba.', arabic: "This mall just opened; let's go inside and take a look." },
    ],
  },
  {
    id: 'gram-9',
    number: 19,
    category: 'grammar-trap',
    titleAr: 'Repetition: 再 (future "again") vs. 又 (past "again")',
    chapterRef: 'Chapters 6 & 15',
    items: [
      { hanzi: '再', pinyin: 'zài', meaningAr: 'again (NOT yet happened — future/plan)', hintAr: '我想再去一次中国' },
      { hanzi: '又', pinyin: 'yòu', meaningAr: 'again (ALREADY happened — past)', hintAr: '昨天他又去打篮球了' },
    ],
    trapTipAr:
      'Look at the tense! Future wishes, suggestions, or plans (想, 要, 吧) ALWAYS take 再; already-happened repetitions (了, 昨天) take 又.',
    examples: [
      { hanzi: '虽然去过一次，但是很想再去一次。', pinyin: 'Suīrán qù guo yí cì, dànshì hěn xiǎng zài qù yí cì.', arabic: "Although I've been once, I really want to go again." },
      { hanzi: '我再给她买个大大的生日蛋糕。', pinyin: 'Wǒ zài gěi tā mǎi gè dàdà de shēngrì dàngāo.', arabic: "I'll also buy her a big birthday cake." },
    ],
  },
  {
    id: 'gram-10',
    number: 20,
    category: 'grammar-trap',
    titleAr: 'Separable Verb Trap: 帮 vs. 帮忙 & Word Order with 告诉 / 给',
    chapterRef: 'Chapters 1, 10, 13',
    items: [
      { hanzi: '帮 + Person', pinyin: 'bāng + Person', meaningAr: 'help someone (takes direct object)', hintAr: '这次爸爸帮你' },
      { hanzi: '帮忙', pinyin: 'bāngmáng', meaningAr: 'help out (NO direct object after 忙!)', hintAr: 'Say 帮个忙 / 帮我一个忙, NEVER *帮忙我' },
    ],
    trapTipAr:
      '帮忙 already contains the object 忙 ("busy-ness"), so you CANNOT put a person after it! Say 这次爸爸帮你 or 请你帮个忙. Similarly, say 告诉我 (not *告诉给我).',
    examples: [
      { hanzi: '这次爸爸帮你，下次你自己准备。', pinyin: 'Zhè cì bàba bāng nǐ, xià cì nǐ zìjǐ zhǔnbèi.', arabic: 'Dad will help you this time; next time prepare it yourself.' },
      { hanzi: '你有事可以叫李文帮忙，他还在学校呢。', pinyin: 'Nǐ yǒushì kěyǐ jiào Lǐ Wén bāngmáng, tā hái zài xuéxiào ne.', arabic: 'If you need help, you can ask Li Wen; he is still at school.' },
    ],
  },
];

export const CONFUSABLES_QUIZ_QUESTIONS: ConfusableQuizQuestion[] = [
  {
    id: 'cq-1',
    category: 'visual-phonetic',
    promptZh: '这里离家很 ____ ，还是走路吧。',
    promptPinyin: 'Zhèlǐ lí jiā hěn ____ , háishi zǒulù ba.',
    promptAr: "Here is very close to home—let's walk instead.",
    options: [
      { hanzi: '近', pinyin: 'jìn' },
      { hanzi: '进', pinyin: 'jìn' },
      { hanzi: '远', pinyin: 'yuǎn' },
    ],
    correctIndex: 0,
    explanationAr:
      '近 (with 斤 inside) means "close/near" (离家很近). 进 (with 井 inside) is the verb "to enter".',
  },
  {
    id: 'cq-2',
    category: 'visual-phonetic',
    promptZh: '北京这几天虽然是 ____ 天，但是有点儿冷。',
    promptPinyin: 'Běijīng zhè jǐ tiān suīrán shì ____ tiān, dànshì yǒudiǎnr lěng.',
    promptAr: "Although it's been sunny in Beijing these days, it's a bit cold.",
    options: [
      { hanzi: '睛', pinyin: 'jīng' },
      { hanzi: '晴', pinyin: 'qíng' },
      { hanzi: '请', pinyin: 'qǐng' },
    ],
    correctIndex: 1,
    explanationAr:
      '晴 uses the sun radical 日 for sunny weather (晴天). 睛 uses the eye radical 目 (眼睛).',
  },
  {
    id: 'cq-3',
    category: 'visual-phonetic',
    promptZh: '虽然你 ____ 了，但是我记得。',
    promptPinyin: 'Suīrán nǐ ____ le, dànshì wǒ jìde.',
    promptAr: 'Even though you forgot, I remembered.',
    options: [
      { hanzi: '忙', pinyin: 'máng' },
      { hanzi: '忘', pinyin: 'wàng' },
      { hanzi: '往', pinyin: 'wǎng' },
    ],
    correctIndex: 1,
    explanationAr:
      '忘 (亡 over 心) means "forget", contrasting with 记得 ("remember"). 忙 means "busy" and 往 means "towards".',
  },
  {
    id: 'cq-4',
    category: 'visual-phonetic',
    promptZh: '你看，这两 ____ 手表怎么样？',
    promptPinyin: 'Nǐ kàn, zhè liǎng ____ shǒubiǎo zěnmeyàng?',
    promptAr: 'Look, how do these two wristwatches look?',
    options: [
      { hanzi: '快', pinyin: 'kuài' },
      { hanzi: '块', pinyin: 'kuài' },
      { hanzi: '条', pinyin: 'tiáo' },
    ],
    correctIndex: 1,
    explanationAr:
      '块 (with earth radical 土) is the measure word for wristwatches (两块手表). 快 (with heart radical 忄) means "fast".',
  },
  {
    id: 'cq-5',
    category: 'visual-phonetic',
    promptZh: '工作太多了，下班的时候没做 ____ 。',
    promptPinyin: 'Gōngzuò tài duō le, xiàbān de shíhou méi zuò ____ .',
    promptAr: "There was too much work, and I didn't finish it when I got off work.",
    options: [
      { hanzi: '玩', pinyin: 'wán' },
      { hanzi: '完', pinyin: 'wán' },
      { hanzi: '晚', pinyin: 'wǎn' },
    ],
    correctIndex: 1,
    explanationAr:
      '完 (with roof 宀) is the resultative complement meaning "finish/complete" (没做完). 玩 means "play".',
  },
  {
    id: 'cq-6',
    category: 'visual-phonetic',
    promptZh: '天中，你怎么一下课就 ____ 外跑？',
    promptPinyin: 'Tiānzhōng, nǐ zěnme yí xiàkè jiù ____ wài pǎo?',
    promptAr: 'Tianzhong, why did you run outside right after class ended?',
    options: [
      { hanzi: '住', pinyin: 'zhù' },
      { hanzi: '往', pinyin: 'wǎng' },
      { hanzi: '离', pinyin: 'lí' },
    ],
    correctIndex: 1,
    explanationAr:
      '往 (with step radical 彳) means "towards" (往外跑). 住 (with person radical 亻) means "live/stay".',
  },
  {
    id: 'cq-7',
    category: 'grammar-trap',
    promptZh: '妈妈，我们没来 ____ 这家商场。',
    promptPinyin: 'Māma, wǒmen méi lái ____ zhè jiā shāngchǎng.',
    promptAr: "Mom, we haven't been to this shopping mall before.",
    options: [
      { hanzi: '了', pinyin: 'le' },
      { hanzi: '过', pinyin: 'guo' },
      { hanzi: '着', pinyin: 'zhe' },
    ],
    correctIndex: 1,
    explanationAr:
      'To negate past life experience, always use 没 + Verb + 过 (没来过). 了 is dropped with 没, and 着 marks ongoing state.',
  },
  {
    id: 'cq-8',
    category: 'grammar-trap',
    promptZh: '王老师，你家楼下站 ____ 一个人。',
    promptPinyin: 'Wáng lǎoshī, nǐ jiā lóuxià zhàn ____ yí gè rén.',
    promptAr: 'Teacher Wang, there is someone standing downstairs outside your home.',
    options: [
      { hanzi: '着', pinyin: 'zhe' },
      { hanzi: '过', pinyin: 'guo' },
      { hanzi: '得', pinyin: 'de' },
    ],
    correctIndex: 0,
    explanationAr:
      'Existential posture sentences use Location + Verb + 着 + Person/Thing (楼下站着一个人).',
  },
  {
    id: 'cq-9',
    category: 'grammar-trap',
    promptZh: '他篮球打 ____ 很好。',
    promptPinyin: 'Tā lánqiú dǎ ____ hěn hǎo.',
    promptAr: 'He plays basketball very well.',
    options: [
      { hanzi: '的', pinyin: 'de' },
      { hanzi: '地', pinyin: 'de' },
      { hanzi: '得', pinyin: 'de' },
    ],
    correctIndex: 2,
    explanationAr:
      'Use 得 after a verb to introduce a degree complement (打得很好). 的 precedes nouns and 地 precedes verbs.',
  },
  {
    id: 'cq-10',
    category: 'grammar-trap',
    promptZh: '我这里 ____ 北京冷多了！',
    promptPinyin: 'Wǒ zhèlǐ ____ Běijīng lěng duō le!',
    promptAr: 'It is much colder here than in Beijing!',
    options: [
      { hanzi: '离', pinyin: 'lí' },
      { hanzi: '比', pinyin: 'bǐ' },
      { hanzi: '没有', pinyin: 'méiyǒu' },
    ],
    correctIndex: 1,
    explanationAr:
      'Affirmative comparison with a degree complement uses A + 比 + B + Adj + 多了 (这里比北京冷多了).',
  },
  {
    id: 'cq-11',
    category: 'grammar-trap',
    promptZh: '儿子的个子 ____ 他那么高。',
    promptPinyin: 'Érzi de gèzi ____ tā nàme gāo.',
    promptAr: "Our son isn't as tall as him.",
    options: [
      { hanzi: '没有', pinyin: 'méiyǒu' },
      { hanzi: '比', pinyin: 'bǐ' },
      { hanzi: '不', pinyin: 'bù' },
    ],
    correctIndex: 0,
    explanationAr:
      'To express "A is not as [Adj] as B", use A + 没有 + B + (那么) + Adj.',
  },
  {
    id: 'cq-12',
    category: 'grammar-trap',
    promptZh: '____ 明天考试，所以我今晚要好好看书。',
    promptPinyin: '____ míngtiān kǎoshì, suǒyǐ wǒ jīnwǎn yào hǎohǎo kànshū.',
    promptAr: 'Because the exam is tomorrow, I need to study carefully tonight.',
    options: [
      { hanzi: '虽然', pinyin: 'suīrán' },
      { hanzi: '因为', pinyin: 'yīnwèi' },
      { hanzi: '但是', pinyin: 'dànshì' },
    ],
    correctIndex: 1,
    explanationAr:
      '所以 ("so/therefore") always pairs with 因为 ("because"), never with 虽然 ("although").',
  },
  {
    id: 'cq-13',
    category: 'grammar-trap',
    promptZh: '明天 ____ 考试了，你准备好了吗？',
    promptPinyin: 'Míngtiān ____ kǎoshì le, nǐ zhǔnbèi hǎo le ma?',
    promptAr: 'The exam is coming tomorrow—are you ready?',
    options: [
      { hanzi: '快要', pinyin: 'kuàiyào' },
      { hanzi: '就要', pinyin: 'jiùyào' },
      { hanzi: '已经', pinyin: 'yǐjīng' },
    ],
    correctIndex: 1,
    explanationAr:
      'When a specific time word (明天) is present, use 就要……了 — 快要……了 cannot follow a specific time word.',
  },
  {
    id: 'cq-14',
    category: 'grammar-trap',
    promptZh: '虽然去过一次中国，但是我很想 ____ 去一次。',
    promptPinyin: 'Suīrán qù guo yí cì Zhōngguó, dànshì wǒ hěn xiǎng ____ qù yí cì.',
    promptAr: "Although I've been to China once, I really want to go again.",
    options: [
      { hanzi: '又', pinyin: 'yòu' },
      { hanzi: '再', pinyin: 'zài' },
      { hanzi: '还', pinyin: 'hái' },
    ],
    correctIndex: 1,
    explanationAr:
      'Use 再 for a future/planned repetition (我想再去一次). 又 is reserved for repetitions that have already occurred.',
  },
  {
    id: 'cq-15',
    category: 'grammar-trap',
    promptZh: '咖啡店 ____ 这儿有点儿远。',
    promptPinyin: 'Kāfēidiàn ____ zhèr yǒudiǎnr yuǎn.',
    promptAr: 'The coffee shop is a bit far from here.',
    options: [
      { hanzi: '从', pinyin: 'cóng' },
      { hanzi: '往', pinyin: 'wǎng' },
      { hanzi: '离', pinyin: 'lí' },
    ],
    correctIndex: 2,
    explanationAr:
      'Use 离 to state the distance between two places (A 离 B 很远/很近). 从 marks origin of motion and 往 marks direction.',
  },
];
