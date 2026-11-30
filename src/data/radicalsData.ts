export interface RadicalItem {
  id: string;
  radical: string;
  pinyin: string;
  meaningAr: string;
  meaningEn: string;
  memoryTipAr: string;
  /** Exact simplified Hanzi characters appearing in our curriculum that contain this radical */
  matchChars: string[];
}

export const HSK_RADICALS_DATA: RadicalItem[] = [
  {
    id: 'rad-ren',
    radical: '亻',
    pinyin: 'rén zì páng',
    meaningAr: 'Person / Human',
    meaningEn: 'Person',
    memoryTipAr:
      'Resembles a person standing in profile — appears on the left of characters related to people, pronouns, and everyday human actions such as 你, 他, 们, 做, and 住.',
    matchChars: ['你', '们', '他', '休', '做', '住', '件', '便', '什', '候', '但', '位', '体', '像', '介'],
  },
  {
    id: 'rad-shui',
    radical: '氵',
    pinyin: 'sān diǎn shuǐ',
    meaningAr: 'Water / Liquid',
    meaningEn: 'Water',
    memoryTipAr:
      'Three droplets of water stacked on the left — appears in characters linked to liquids, water, and flow such as 洗 (wash), 游, 泳 (swim), 酒 (hotel/wine), and 没.',
    matchChars: ['没', '法', '汉', '漂', '泰', '洗', '游', '泳', '酒'],
  },
  {
    id: 'rad-kou',
    radical: '口',
    pinyin: 'kǒu zì páng',
    meaningAr: 'Mouth / Speech / Eating',
    meaningEn: 'Mouth',
    memoryTipAr:
      'A square depicting an open mouth — appears in verbs of eating, drinking, speaking, and particles such as 吃, 喝, 叫, 啊, 咖, 啡, 告, 右, 可, and 商.',
    matchChars: [
      '口', '叫', '吗', '呢', '吃', '喝', '唱', '听', '问', '吧', '啊',
      '喂', '哪', '哥', '同', '喜', '售', '员', '号', '商', '回', '只', '和',
      '咖', '啡', '告', '右', '可', '名', '虽', '向',
    ],
  },
  {
    id: 'rad-yan',
    radical: '讠',
    pinyin: 'yán zì páng',
    meaningAr: 'Speech / Words / Language',
    meaningEn: 'Speech',
    memoryTipAr:
      'A dot over a vertical hook symbolizing spoken words — consistently linked to speaking, words, and language such as 让, 试, 记 (remember), 词 (word), 诉 (tell), 请, 谢, and 说.',
    matchChars: ['请', '谢', '说', '话', '认', '识', '读', '课', '谁', '让', '试', '记', '词', '诉'],
  },
  {
    id: 'rad-nv',
    radical: '女',
    pinyin: 'nǚ zì páng',
    meaningAr: 'Woman / Female',
    meaningEn: 'Woman',
    memoryTipAr:
      'Depicts a seated woman — appears in female family members, surnames, and 好 (woman 女 + child 子 = good!), as in 奶, 妻, 姓, 始, and 女孩儿.',
    matchChars: ['女', '她', '好', '妈', '姐', '妹', '奶', '妻', '姓', '始'],
  },
  {
    id: 'rad-mu',
    radical: '木',
    pinyin: 'mù zì páng',
    meaningAr: 'Tree / Wood',
    meaningEn: 'Tree / Wood',
    memoryTipAr:
      'A tree trunk with branches and roots — appears in furniture, school, fruit, and cups such as 桌 (table), 椅 (chair), 杯 (cup), 校, 果, and 本.',
    matchChars: ['桌', '椅', '本', '校', '机', '休', '杯', '样', '果', '来', '楼', '条', '床'],
  },
  {
    id: 'rad-ri',
    radical: '日',
    pinyin: 'rì zì páng',
    meaningAr: 'Sun / Day / Time',
    meaningEn: 'Sun / Day',
    memoryTipAr:
      'A rectangular window representing the sun — appears in characters tied to time, weather, and days such as 晴 (sunny), 时 (time), 日 (day), 明, 早, 晚, and 是.',
    matchChars: ['日', '明', '时', '早', '晚', '星', '昨', '是', '晴'],
  },
  {
    id: 'rad-yue',
    radical: '月',
    pinyin: 'yuè zì páng',
    meaningAr: 'Moon / Month / Body',
    meaningEn: 'Moon / Body',
    memoryTipAr:
      'A crescent moon with two inner strokes — marks months, time, and body/health terms such as 服 (舒服), 能 (可能), 阴 (cloudy), 有, 朋, and 月.',
    matchChars: ['月', '明', '期', '朋', '脑', '服', '能', '有', '胡', '阴'],
  },
  {
    id: 'rad-xin',
    radical: '心 / 忄',
    pinyin: 'xīn zì dǐ / shù xīn',
    meaningAr: 'Heart / Emotion / Thought',
    meaningEn: 'Heart / Mind',
    memoryTipAr:
      'Appears in two forms: 心 at the bottom (意, 思, 忘 forget, 您, 想) or 忄 on the left (快 fast, 慢 slow, 懂 understand, 情, 忙 busy).',
    matchChars: ['您', '想', '忙', '怎', '息', '忘', '懂', '意', '思', '快', '慢', '情'],
  },
  {
    id: 'rad-shou',
    radical: '扌',
    pinyin: 'tí shǒu páng',
    meaningAr: 'Hand / Manual Action',
    meaningEn: 'Hand',
    memoryTipAr:
      'A condensed form of hand (手) on the left — signals physical actions done with the hands such as 打 (play/call), 接 (pick up), 拿 (hold), and 找.',
    matchChars: ['打', '找', '接', '手', '拿'],
  },
  {
    id: 'rad-zouzhi',
    radical: '辶',
    pinyin: 'zǒu zhī páng',
    meaningAr: 'Walk / Movement / Path',
    meaningEn: 'Walk / Path',
    memoryTipAr:
      'Looks like a winding road carrying the character — denotes direction, motion, and distance as in 过, 远 (far), 近 (near), 进 (enter), 送 (send/give), 运 (sport), 这, 边, and 还.',
    matchChars: ['这', '边', '还', '道', '过', '远', '近', '进', '送', '运'],
  },
  {
    id: 'rad-baogai',
    radical: '宀',
    pinyin: 'bǎo gài tóu',
    meaningAr: 'Roof / Home / Shelter',
    meaningEn: 'Roof / House',
    memoryTipAr:
      'Resembles the roof of a house overarching the character — appears in rooms, completion, and home such as 室 (教室 classroom), 完 (complete), 家, 客, 安, and 字.',
    matchChars: ['家', '客', '安', '宜', '字', '它', '完', '室'],
  },
  {
    id: 'rad-shi',
    radical: '饣',
    pinyin: 'shí zì páng',
    meaningAr: 'Food / Meal',
    meaningEn: 'Food / Eat',
    memoryTipAr:
      'A simplified food vessel on the left — immediately signals food, meals, or restaurants as in 饭馆 (restaurant), 饭 (meal), and 饺 (dumpling).',
    matchChars: ['饭', '饺', '馆'],
  },
  {
    id: 'rad-mu-eye',
    radical: '目',
    pinyin: 'mù zì páng',
    meaningAr: 'Eye / Sight / Sleep',
    meaningEn: 'Eye',
    memoryTipAr:
      'Depicts an eye with three horizontal lines — appears in sight and eyes such as 眼, 睛 (眼睛 eye), 看 (look), 睡 (sleep), and 真.',
    matchChars: ['看', '睡', '真', '眼', '睛'],
  },
  {
    id: 'rad-che',
    radical: '车',
    pinyin: 'chē zì páng',
    meaningAr: 'Vehicle / Car / Cart',
    meaningEn: 'Vehicle',
    memoryTipAr:
      'Depicts a wheeled carriage and axle — appears in land transport terms across the course including 公交车 (bus), 车站 (station), 打车 (hail a taxi), and 车.',
    matchChars: ['车'],
  },
  {
    id: 'rad-men',
    radical: '门',
    pinyin: 'mén zì kuàng',
    meaningAr: 'Gate / Doorway',
    meaningEn: 'Gate / Door',
    memoryTipAr:
      'Resembles a double swinging door — seen in 门 (door), 门口 (entrance), 门票 (ticket), 出门 (go out), and 间 (room / 洗手间 washroom).',
    matchChars: ['门', '问', '间', '们'],
  },
  {
    id: 'rad-cao',
    radical: '艹',
    pinyin: 'cǎo zì tóu',
    meaningAr: 'Plant / Grass / Herbs',
    meaningEn: 'Grass / Plant',
    memoryTipAr:
      'Two tiny sprouts atop the character — marks plants, tea, herbs, and flowers such as 花 (flower/spend), 药 (medicine), 茶 (奶茶 milk tea), 蓝 (basketball), and 菜.',
    matchChars: ['菜', '茶', '苹', '药', '花', '蓝'],
  },
  {
    id: 'rad-yu',
    radical: '雨',
    pinyin: 'yǔ zì tóu',
    meaningAr: 'Rain / Weather',
    meaningEn: 'Rain / Weather',
    memoryTipAr:
      'A cloud releasing four raindrops — appears in weather phenomena such as 雨 (rain), 下雨 (to rain), and 雪 (snow).',
    matchChars: ['雨', '雪'],
  },
  {
    id: 'rad-bei',
    radical: '贝',
    pinyin: 'bèi zì páng',
    meaningAr: 'Money / Trade / Value',
    meaningEn: 'Shell / Wealth',
    memoryTipAr:
      'Cowrie shells (贝) served as currency in ancient China — so this radical marks trade and value in 贵 (expensive), 买 (buy), 卖 (sell), 货, and 员.',
    matchChars: ['贵', '买', '卖', '货', '员'],
  },
  {
    id: 'rad-zu',
    radical: '足 / 走',
    pinyin: 'zú / zǒu zì dǐ',
    meaningAr: 'Foot / Stepping / Rising',
    meaningEn: 'Foot / Stepping',
    memoryTipAr:
      'The radicals 足 (foot) and 走 (walk/move) indicate foot motion, sports, or paths — seen in 跑 (run), 踢 (kick), 跳 (dance/jump), 跟 (follow/with), 路 (road), 走 (walk), and 一起.',
    matchChars: ['足', '走', '起', '超', '路', '跑', '踢', '跟', '跳'],
  },
];
