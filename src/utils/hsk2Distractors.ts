/**
 * HSK 2 3.0 Smart Distractor & Grammar Feedback Engine
 *
 * Supplies realistic, level-appropriate grammatical and lexical distractors
 * for fill-in-the-blank drills and exams—testing key HSK 2 distinctions such as:
 * - Aspect particles: 了 / 过 / 着
 * - Comparisons: 比 / 没有 / 更 / 最
 * - Structural particles: 的 / 地 / 得
 * - Conjunctions: 虽然 / 但是 / 因为 / 所以 / 还是 / 或者 / 那
 * - Directional complements: 上来 / 下来 / 上去 / 下去 / 进来 / 进去 / 回来 / 回去 / 出去 / 过来 / 过去
 * - Adverbs & prepositions: 就 / 才 / 已经 / 正 / 快要 / 别 / 从 / 往 / 离 / 给 / 让 / 跟
 */

export interface SmartBlankRule {
  /** High-value HSK 2 distractors ordered by pedagogical relevance */
  distractors: string[];
  /** Concise HSK 2 grammar/usage explanation shown after answering */
  tip: string;
}

export const HSK2_PINYIN_LOOKUP: Record<string, string> = {
  // Particles & structural words
  了: 'le',
  过: 'guo',
  着: 'zhe',
  的: 'de',
  地: 'de',
  得: 'de',
  吗: 'ma',
  呢: 'ne',
  吧: 'ba',
  啊: 'a',

  // Comparisons, conjunctions & adverbs
  比: 'bǐ',
  没有: 'méiyǒu',
  没: 'méi',
  不: 'bù',
  更: 'gèng',
  最: 'zuì',
  虽然: 'suīrán',
  但是: 'dànshì',
  但: 'dàn',
  因为: 'yīnwèi',
  所以: 'suǒyǐ',
  如果: 'rúguǒ',
  不但: 'búdàn',
  而且: 'érqiě',
  还是: 'háishi',
  或者: 'huòzhě',
  那: 'nà',
  就: 'jiù',
  才: 'cái',
  已经: 'yǐjīng',
  正在: 'zhèngzài',
  正: 'zhèng',
  快要: 'kuàiyào',
  就要: 'jiùyào',
  别: 'bié',
  再: 'zài',
  又: 'yòu',
  还: 'hái',
  也: 'yě',
  都: 'dōu',
  经常: 'jīngcháng',
  有时: 'yǒushí',
  一起: 'yìqǐ',
  从小: 'cóngxiǎo',
  好: 'hǎo',
  很: 'hěn',
  太: 'tài',
  真: 'zhēn',
  非常: 'fēicháng',
  一点儿: 'yìdiǎnr',
  有点儿: 'yǒudiǎnr',
  每: 'měi',
  这么: 'zhème',
  那么: 'nàme',
  这样: 'zhèyàng',
  那样: 'nàyàng',
  为什么: 'wèi shénme',
  怎么: 'zěnme',
  怎么样: 'zěnmeyàng',

  // Prepositions & modals
  给: 'gěi',
  让: 'ràng',
  跟: 'gēn',
  从: 'cóng',
  往: 'wǎng',
  离: 'lí',
  在: 'zài',
  到: 'dào',
  把: 'bǎ',
  对: 'duì',
  可能: 'kěnéng',
  可以: 'kěyǐ',
  应该: 'yīnggāi',
  会: 'huì',
  能: 'néng',
  想: 'xiǎng',
  要: 'yào',
  希望: 'xīwàng',

  // Directional & resultative verbs
  上来: 'shànglái',
  下来: 'xiàlái',
  上去: 'shàngqù',
  下去: 'xiàqù',
  进来: 'jìnlái',
  进去: 'jìnqù',
  出来: 'chūlái',
  出去: 'chūqù',
  回来: 'huílái',
  回去: 'huíqù',
  过来: 'guòlái',
  过去: 'guòqù',
  完: 'wán',
  懂: 'dǒng',
  错: 'cuò',
  坏: 'huài',
  打开: 'dǎkāi',
  开始: 'kāishǐ',

  // Positions & directions
  上面: 'shàngmiàn',
  下面: 'xiàmiàn',
  里面: 'lǐmiàn',
  外面: 'wàimiàn',
  前面: 'qiánmiàn',
  后面: 'hòumiàn',
  左边: 'zuǒbian',
  右边: 'yòubian',
  左: 'zuǒ',
  右: 'yòu',
  旁边: 'pángbiān',
  门口: 'ménkǒu',
  路上: 'lùshang',

  // Measure words
  个: 'gè',
  次: 'cì',
  名: 'míng',
  间: 'jiān',
  条: 'tiáo',
  位: 'wèi',
  笔: 'bǐ',
  块: 'kuài',
  件: 'jiàn',
  本: 'běn',
  杯: 'bēi',
  张: 'zhāng',
  只: 'zhī',
  口: 'kǒu',
  家: 'jiā',
  斤: 'jīn',
  元: 'yuán',
  岁: 'suì',
  万: 'wàn',
  千: 'qiān',
  百: 'bǎi',

  // Common HSK 2 verbs & adjectives
  接: 'jiē',
  送: 'sòng',
  帮: 'bāng',
  帮忙: 'bāngmáng',
  介绍: 'jièshào',
  告诉: 'gàosu',
  记得: 'jìde',
  忘: 'wàng',
  试: 'shì',
  穿: 'chuān',
  拿: 'ná',
  洗: 'xǐ',
  打: 'dǎ',
  踢: 'tī',
  跑: 'pǎo',
  走: 'zǒu',
  走路: 'zǒulù',
  站: 'zhàn',
  坐: 'zuò',
  进: 'jìn',
  动: 'dòng',
  等: 'děng',
  准备: 'zhǔnbèi',
  点: 'diǎn',
  花: 'huā',
  教: 'jiāo',
  考: 'kǎo',
  考试: 'kǎoshì',
  笑: 'xiào',
  飞: 'fēi',
  好像: 'hǎoxiàng',
  游泳: 'yóuyǒng',
  跑步: 'pǎobù',
  跳舞: 'tiàowǔ',
  旅游: 'lǚyóu',
  打车: 'dǎchē',
  上网: 'shàngwǎng',
  出国: 'chūguó',
  出门: 'chūmén',
  开学: 'kāixué',
  过年: 'guònián',
  远: 'yuǎn',
  近: 'jìn',
  快: 'kuài',
  慢: 'màn',
  高: 'gāo',
  矮: 'ǎi',
  长: 'cháng',
  短: 'duǎn',
  晴: 'qíng',
  阴: 'yīn',
  冷: 'lěng',
  热: 'rè',
  累: 'lèi',
  疼: 'téng',
  舒服: 'shūfu',
  快乐: 'kuàilè',
  不错: 'búcuò',
  有意思: 'yǒu yìsi',
  没意思: 'méi yìsi',
  不好意思: 'bù hǎoyìsi',

  // Colors & nouns
  白色: 'báisè',
  红色: 'hóngsè',
  绿色: 'lǜsè',
  黑色: 'hēisè',
  颜色: 'yánsè',
  公交车: 'gōngjiāochē',
  地铁: 'dìtiě',
  车站: 'chēzhàn',
  机场: 'jīchǎng',
  机票: 'jīpiào',
  门票: 'ménpiào',
  票: 'piào',
  篮球: 'lánqiú',
  足球: 'zúqiú',
  手表: 'shǒubiǎo',
  裤子: 'kùzi',
  书包: 'shūbāo',
  本子: 'běnzi',
  姐姐: 'jiějie',
  弟弟: 'dìdi',
  哥哥: 'gēge',
  妹妹: 'mèimei',
  爷爷: 'yéye',
  奶奶: 'nǎinai',
  妻子: 'qīzi',
  丈夫: 'zhàngfu',
  男孩儿: 'nánháir',
  女孩儿: 'nǚháir',
  小孩儿: 'xiǎoháir',
  帮个忙: 'bāng gè máng',
  打个电话: 'dǎ gè diànhuà',
  吃烤鸭: 'chī kǎoyā',
  去旅游: 'qù lǚyóu',
  同学们: 'tóngxuémen',
  王老师: 'Wáng lǎoshī',
  学生: 'xuéshēng',
  谢谢: 'xièxie',
  不客气: 'bú kèqi',
  再见: 'zàijiàn',
  你好: 'nǐ hǎo',
  您好: 'nín hǎo',
  大家: 'dàjiā',
  你们: 'nǐmen',
  他们: 'tāmen',
  她们: 'tāmen',
  它们: 'tāmen',
};

/**
 * Pedagogically curated HSK 2 distractor sets for core grammar & high-confusion targets.
 * Prioritizes authentic HSK 2 contrasts over unrelated random chapter words.
 */
export const HSK2_SMART_BLANK_RULES: Record<string, SmartBlankRule> = {
  // Core Aspect Particles: 了 / 过 / 着
  过: {
    distractors: ['着', '得', '地', '了'],
    tip: 'Experiential aspect 过 (guo) follows a verb to express past experience ("have ever done"), negated with 没 + V + 过.',
  },
  着: {
    distractors: ['过', '得', '地', '了'],
    tip: 'Continuous particle 着 (zhe) follows a verb to show an ongoing state or posture (e.g., 坐着, 站着, 下着雪, 拿着).',
  },
  了: {
    distractors: ['过', '着', '得', '呢'],
    tip: '了 marks a completed action or a new change of state, contrasting with 过 (past experience) and 着 (continuous state).',
  },

  // Structural Particles: 得 / 地 / 的
  得: {
    distractors: ['的', '地', '着', '过'],
    tip: 'Use 得 (de) AFTER a verb or adjective to introduce a degree or result complement (e.g., 打得很好, 跑得很快).',
  },
  地: {
    distractors: ['的', '得', '着', '过'],
    tip: 'Use 地 (de) BEFORE a verb to turn an adjective/adverbial phrase into a manner modifier (e.g., 高兴地说, 慢慢地走).',
  },

  // Comparisons: 比 / 没有 / 更 / 最
  比: {
    distractors: ['没有', '跟', '离', '从'],
    tip: 'Use A + 比 + B + Adj for affirmative comparisons ("A is more ... than B"). Never add 很 directly before the adjective.',
  },
  更: {
    distractors: ['最', '还', '正', '别'],
    tip: '更 (gèng, "even more") compares two things ("A is even better"), whereas 最 (zuì, "the most") marks a superlative among three or more.',
  },
  最: {
    distractors: ['更', '太', '正', '才'],
    tip: '最 (zuì, "most") expresses the highest degree (e.g., 我最喜欢吃中国菜), contrasting with 更 ("even more").',
  },

  // Conjunction Pairs: 虽然…但是 / 因为…所以 / 还是 / 那
  虽然: {
    distractors: ['因为', '所以', '但是', '如果'],
    tip: '虽然 ("although") pairs with 但是 ("but") to express contrast/concession, unlike 因为…所以 (cause and effect).',
  },
  但是: {
    distractors: ['所以', '因为', '虽然', '还是'],
    tip: '但是 ("but") introduces a contrasting clause and commonly pairs with 虽然 ("although").',
  },
  但: {
    distractors: ['所以', '因为', '还', '就'],
    tip: '但 (short for 但是, "but") introduces a contrast between two clauses.',
  },
  因为: {
    distractors: ['虽然', '但是', '所以', '如果'],
    tip: '因为 ("because") introduces the reason and pairs with 所以 ("so/therefore") to introduce the result.',
  },
  所以: {
    distractors: ['但是', '因为', '虽然', '还是'],
    tip: '所以 ("therefore/so") introduces a result, pairing with 因为 ("because") rather than 虽然.',
  },
  还是: {
    distractors: ['或者', '但是', '因为', '已经'],
    tip: '还是 serves two core HSK 2 roles: "or" in choice questions (A 还是 B?) and "had better" in suggestions (还是……吧).',
  },
  那: {
    distractors: ['但', '因为', '虽然', '还'],
    tip: 'At the start of a clause, 那 means "in that case / then", linking naturally to what was just said.',
  },

  // Time & Modal Adverbs: 就 / 已经 / 正 / 快要 / 别 / 经常 / 有时
  就: {
    distractors: ['才', '正', '别', '更'],
    tip: '就 emphasizes immediacy, precision ("precisely"), or conditional flow (e.g., 一……就……, 有事就找我).',
  },
  已经: {
    distractors: ['快要', '正在', '经常', '有时'],
    tip: '已经 ("already") marks an action/state already reached (often with 了), contrasting with 快要 ("about to") and 正在 ("in progress").',
  },
  正: {
    distractors: ['已经', '快要', '就', '别'],
    tip: '正 (zhèng) indicates an action happening right at this moment (often paired with 着……呢, e.g., 正下着雪呢).',
  },
  快要: {
    distractors: ['已经', '正在', '经常', '还是'],
    tip: '快要……了 ("about to / soon") signals an imminent event and cannot be combined with a specific clock/calendar time word.',
  },
  别: {
    distractors: ['没', '正', '更', '最'],
    tip: '别 (bié, "don’t / had better not") is used in negative imperatives and polite advice (e.g., 别晚了, 别看电影了).',
  },
  经常: {
    distractors: ['已经', '快要', '有时', '从小'],
    tip: '经常 ("often/frequently") denotes high frequency, contrasting with 有时 ("sometimes") and 已经 ("already").',
  },
  有时: {
    distractors: ['经常', '已经', '从小', '快要'],
    tip: '有时 ("sometimes") marks occasional repetition, often paired as 有时……，有时…….',
  },
  从小: {
    distractors: ['经常', '已经', '快要', '有时'],
    tip: '从小 ("since childhood") marks a starting point in early life, often followed by 就.',
  },
  每: {
    distractors: ['这', '那', '几', '最'],
    tip: '每 ("every/each") typically pairs with 都 in the predicate (e.g., 他每天都去游泳).',
  },
  可能: {
    distractors: ['希望', '已经', '虽然', '因为'],
    tip: '可能 expresses possibility ("probably/maybe"), contrasting with 希望 ("hope/wish").',
  },
  希望: {
    distractors: ['可能', '记得', '准备', '告诉'],
    tip: '希望 ("hope/wish") expresses a desire for an outcome and can take a full clause as its object.',
  },

  // Prepositions: 从 / 往 / 离 / 给 / 让 / 跟
  从: {
    distractors: ['往', '离', '跟', '比'],
    tip: '从 ("from") marks the starting point in space or time (e.g., 从北京回来), unlike 往 ("towards") and 离 ("away from").',
  },
  往: {
    distractors: ['从', '离', '跟', '给'],
    tip: '往 ("towards") indicates direction of movement (e.g., 往外跑, 往前走), unlike 从 ("from").',
  },
  离: {
    distractors: ['从', '往', '比', '跟'],
    tip: 'Use A + 离 + B + 远/近 to express distance between two places (e.g., 咖啡店离这儿有点儿远).',
  },
  给: {
    distractors: ['让', '跟', '从', '离'],
    tip: '给 ("to/for") introduces the recipient of an action (e.g., 给我打电话, 给女儿买礼物).',
  },
  让: {
    distractors: ['给', '跟', '比', '离'],
    tip: '让 ("let/ask/make") forms a pivotal sentence: Subject + 让 + Person + Verb (e.g., 让我来接你们).',
  },
  跟: {
    distractors: ['给', '离', '比', '往'],
    tip: '跟 ("with/and") links people doing something together (e.g., 跟爸爸跑步, 跟同学说好了).',
  },

  // Directional Complements: 上来 / 下来 / 上去 / 下去 / 进来 / 进去 / 回来 / 回去 / 出去 / 过来 / 过去
  上来: {
    distractors: ['上去', '下来', '下去'],
    tip: '上来 means "come up" (upward motion TOWARDS the speaker), contrasting with 上去 ("go up" away from speaker).',
  },
  下来: {
    distractors: ['下去', '上来', '上去'],
    tip: '下来 means "come down" (downward motion TOWARDS the speaker), contrasting with 下去 ("go down" away from speaker).',
  },
  上去: {
    distractors: ['上来', '下去', '下来'],
    tip: '上去 means "go up" (upward motion AWAY from the speaker), contrasting with 上来 ("come up").',
  },
  下去: {
    distractors: ['下来', '上去', '上来'],
    tip: '下去 means "go down" (downward motion AWAY from the speaker), contrasting with 下来 ("come down").',
  },
  进来: {
    distractors: ['进去', '出去', '过来'],
    tip: '进来 means "come in" (inward motion TOWARDS the speaker inside), contrasting with 进去 ("go in").',
  },
  进去: {
    distractors: ['进来', '出去', '过去'],
    tip: '进去 means "go in" (inward motion AWAY from the speaker outside), contrasting with 进来 ("come in").',
  },
  回来: {
    distractors: ['回去', '出去', '过来'],
    tip: '回来 means "come back" (returning TOWARDS the speaker), contrasting with 回去 ("go back").',
  },
  回去: {
    distractors: ['回来', '出去', '进去'],
    tip: '回去 means "go back" (returning AWAY from the speaker), contrasting with 回来 ("come back").',
  },
  出去: {
    distractors: ['进去', '回来', '回去'],
    tip: '出去 means "go out" (outward motion AWAY from the speaker), contrasting with 进去 ("go in").',
  },
  过来: {
    distractors: ['过去', '进来', '回来'],
    tip: '过来 means "come over here" (towards the speaker), contrasting with 过去 ("go over there").',
  },
  过去: {
    distractors: ['过来', '进去', '回去'],
    tip: '过去 means "go over there / pass by" (away from the speaker), contrasting with 过来 ("come over").',
  },

  // Resultative complements & separable verbs
  完: {
    distractors: ['错', '坏', '懂', '着'],
    tip: 'Resultative complement 完 after a verb means "to finish doing" (e.g., 没做完, 看完).',
  },
  帮: {
    distractors: ['帮忙', '让', '给', '等'],
    tip: '帮 can take a person object directly (帮你), whereas separable verb 帮忙 cannot take a direct object (*帮忙你 is wrong).',
  },
  帮忙: {
    distractors: ['介绍', '准备', '告诉', '开始'],
    tip: '帮忙 ("help out") is a verb-object compound; to insert a modifier or person, split it (帮个忙 / 帮我一个忙).',
  },

  // Measure words
  条: {
    distractors: ['间', '位', '名', '次'],
    tip: '条 (tiáo) is the measure word for long, narrow, or flexible items such as pants (一条裤子), roads (一条路), and fish (一条鱼).',
  },
  间: {
    distractors: ['条', '位', '次', '名'],
    tip: '间 (jiān) is the measure word for rooms (一间教室, 两间房间).',
  },
  名: {
    distractors: ['间', '条', '次', '笔'],
    tip: '名 (míng) is a formal measure word for people with roles/titles (一名学生, 三千多名外国学生).',
  },
  位: {
    distractors: ['条', '间', '次', '笔'],
    tip: '位 (wèi) is a polite/respectful measure word for people (这位老师, 你旁边这位).',
  },
  次: {
    distractors: ['条', '间', '位', '名'],
    tip: '次 (cì) counts occurrences or times an action happens (第一次, 再去一次).',
  },

  // Spatial / Directional pairs
  左边: {
    distractors: ['右边', '前面', '后面', '里面'],
    tip: '左边 ("left side") contrasts with 右边 ("right side"), 前面 ("front"), and 后面 ("back").',
  },
  右边: {
    distractors: ['左边', '前面', '后面', '旁边'],
    tip: '右边 ("right side") contrasts with 左边 ("left side") and 旁边 ("beside").',
  },
  上面: {
    distractors: ['下面', '里面', '外面', '前面'],
    tip: '上面 ("on top / above") contrasts with 下面 ("below"), 里面 ("inside"), and 外面 ("outside").',
  },
  下面: {
    distractors: ['上面', '里面', '外面', '后面'],
    tip: '下面 ("below / downstairs") contrasts with 上面 ("above / on top").',
  },
  里面: {
    distractors: ['外面', '上面', '下面', '旁边'],
    tip: '里面 ("inside") contrasts with 外面 ("outside").',
  },
  外面: {
    distractors: ['里面', '上面', '下面', '前面'],
    tip: '外面 ("outside") contrasts with 里面 ("inside").',
  },
  前面: {
    distractors: ['后面', '左边', '右边', '旁边'],
    tip: '前面 ("in front") contrasts with 后面 ("behind").',
  },
  后面: {
    distractors: ['前面', '上面', '里面', '旁边'],
    tip: '后面 ("behind / back") contrasts with 前面 ("in front").',
  },
  旁边: {
    distractors: ['前面', '后面', '里面', '外面'],
    tip: '旁边 ("beside / next to") specifies proximity beside someone or something.',
  },

  // High-frequency HSK 2 lexical oppositions
  远: {
    distractors: ['近', '慢', '高', '长'],
    tip: '远 ("far") is the direct antonym of 近 ("close/near"), commonly used with 离.',
  },
  近: {
    distractors: ['远', '快', '高', '慢'],
    tip: '近 ("near/close") is the direct antonym of 远 ("far"), commonly paired with 离 (离家很近).',
  },
  快: {
    distractors: ['慢', '远', '高', '长'],
    tip: '快 ("fast / hurry up") contrasts with 慢 ("slow").',
  },
  慢: {
    distractors: ['快', '远', '近', '累'],
    tip: '慢 ("slow") contrasts with 快 ("fast"), as in 开慢一点儿 ("drive a bit slower").',
  },
  晴: {
    distractors: ['阴', '冷', '慢', '近'],
    tip: '晴 ("sunny/clear") contrasts directly with 阴 ("cloudy/overcast") in weather expressions.',
  },
  阴: {
    distractors: ['晴', '冷', '远', '坏'],
    tip: '阴 ("cloudy/overcast") contrasts directly with 晴 ("sunny/clear").',
  },
  打: {
    distractors: ['踢', '跑', '拿', '洗'],
    tip: 'Use 打 for hand sports like basketball (打篮球), and 踢 for foot sports like soccer (踢足球).',
  },
  踢: {
    distractors: ['打', '跑', '拿', '走'],
    tip: 'Use 踢 ("kick") for soccer (踢足球), contrasting with 打 for basketball (打篮球).',
  },
  记得: {
    distractors: ['忘', '希望', '准备', '告诉'],
    tip: '记得 ("remember") contrasts with 忘 ("forget") — notice their pairing in Chapter 8 (虽然你忘了，但是我记得).',
  },
  忘: {
    distractors: ['记得', '懂', '试', '帮'],
    tip: '忘 ("forget") contrasts directly with 记得 ("remember").',
  },
  这样: {
    distractors: ['那样', '这么', '那么', '为什么'],
    tip: '这样 ("like this / such") modifies nouns (这样的裤子) or verbs, contrasting with 那样 ("like that").',
  },
  那样: {
    distractors: ['这样', '那么', '这么', '每'],
    tip: '那样 ("like that") refers back to a previously mentioned manner or kind, contrasting with 这样 ("like this").',
  },
  这么: {
    distractors: ['那么', '这样', '那样', '为什么'],
    tip: '这么 ("so / this ...") intensifies adjectives or verbs close to the speaker (这么晚, 这么长时间).',
  },
  那么: {
    distractors: ['这么', '那样', '这样', '更'],
    tip: '那么 ("so / that ...") often appears in negative comparisons: A 没有 B 那么 + Adj.',
  },
  啊: {
    distractors: ['吗', '呢', '吧', '过'],
    tip: 'Sentence-final 啊 softens tone or expresses exclamation/appreciation (人真多啊！多没意思啊！).',
  },
};

/**
 * Resolves up to 3 realistic HSK 2 distractors for a fill-in-the-blank question.
 * Prioritizes smart grammatical/lexical contrast rules when `targetBlank` matches a key HSK 2
 * pattern, while filtering out duplicates or tokens that would create ambiguity, and fills any
 * remaining slots from the sentence's explicit `blankDistractors`.
 */
export function resolveSmartBlankDistractors(
  targetBlank: string,
  sentenceHanzi: string,
  explicitDistractors: string[] = []
): { distractors: string[]; grammarTip?: string } {
  const rule = HSK2_SMART_BLANK_RULES[targetBlank];
  const seen = new Set<string>([targetBlank]);
  const chosen: string[] = [];

  if (rule) {
    for (const candidate of rule.distractors) {
      if (chosen.length >= 3) break;
      if (!candidate || seen.has(candidate)) continue;
      // Avoid offering a distractor that is already the identical opposing paired word in the same sentence
      // (e.g., avoid offering 虽然 as a blank distractor for 但是 if 虽然 is already in the sentence—wait:
      // actually offering 虽然 when 虽然 is already in the sentence is clearly wrong, which is fine!
      // Better: avoid offering a distractor that could also be grammatically valid in the exact same slot.)
      if (targetBlank === '但' && candidate === '但是') continue;
      if (targetBlank === '但是' && candidate === '但') continue;
      if (targetBlank === '快要' && candidate === '就要') continue;
      if (targetBlank === '正' && candidate === '正在') continue;
      // Avoid 没 vs 不 collision or 了 vs 过 collision when sentence has 没...过
      if (targetBlank === '过' && candidate === '了' && sentenceHanzi.includes('没')) continue;
      if (targetBlank === '着' && candidate === '了' && !sentenceHanzi.includes('正') && !sentenceHanzi.includes('还')) {
        continue;
      }
      seen.add(candidate);
      chosen.push(candidate);
    }
  }

  for (const d of explicitDistractors) {
    if (chosen.length >= 3) break;
    if (d && !seen.has(d)) {
      seen.add(d);
      chosen.push(d);
    }
  }

  return {
    distractors: chosen.slice(0, 3),
    grammarTip: rule?.tip,
  };
}
