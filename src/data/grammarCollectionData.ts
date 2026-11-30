export interface GrammarExample {
  id: string;
  hanzi: string;
  pinyin: string;
  arabic: string;
}

export interface GrammarPointCard {
  id: string;
  lessonId: number;
  lessonLabelZh: string;
  titleAr: string;
  titleZh: string;
  formula: string;
  explanationAr: string;
  examTrapTipAr: string;
  examples: GrammarExample[];
}

export const GRAMMAR_COLLECTION_DATA: GrammarPointCard[] = [
  // =========================================================================
  // Chapter 1 — She Treated Us to Peking Duck (她请我们吃了北京烤鸭)
  // =========================================================================
  {
    id: 'gr-l1-1',
    lessonId: 1,
    lessonLabelZh: '第1课',
    titleAr: 'The Adverb 就 (jiù) for Precision & Immediacy',
    titleZh: '副词“就”',
    formula: 'Subject + 就是 + Noun / Condition + 就 + Verb',
    explanationAr:
      'In HSK 2, the adverb 就 (jiù) has two essential uses: (1) before 是 to confirm exact identity ("precisely / must be"), and (2) before a verb to show that an action happens right away or effortlessly under a condition.',
    examTrapTipAr:
      'Exam Tip: 就 always stands BEFORE the verb or 是, never at the end of a clause. Do not confuse 就 (fast / immediate / exact) with 才 (late / difficult).',
    examples: [
      {
        id: 'gr-l1-1-e1',
        hanzi: '是的，你们就是她的学生吧？',
        pinyin: 'Shì de, nǐmen jiùshì tā de xuésheng ba?',
        arabic: 'Yes, you must be her students, right?',
      },
      {
        id: 'gr-l1-1-e2',
        hanzi: '我这几天都不忙，你们有事就找我。',
        pinyin: 'Wǒ zhè jǐ tiān dōu bù máng, nǐmen yǒushì jiù zhǎo wǒ.',
        arabic: "I'm not busy these days, so just come to me if you need anything.",
      },
      {
        id: 'gr-l1-1-e3',
        hanzi: '她就是我的姐姐。',
        pinyin: 'Tā jiùshì wǒ de jiějie.',
        arabic: 'She is my older sister.',
      },
    ],
  },
  {
    id: 'gr-l1-2',
    lessonId: 1,
    lessonLabelZh: '第1课',
    titleAr: 'Preposition 给 (gěi) & Pivotal Sentences with 让 (ràng)',
    titleZh: '介词“给”与兼语句“让”',
    formula: 'Subject + 给 + Recipient + Verb  |  Subject + 让 + Person + Verb',
    explanationAr:
      '给 introduces the recipient of an action BEFORE the main verb (给我打电话, not 打电话给我 in standard patterns). 让 forms a pivotal sentence where the object of 让 becomes the subject of the second verb ("ask / let someone do something").',
    examTrapTipAr:
      'Exam Tip: Place 给 + Person BEFORE the verb phrase (给她打个电话). Also note that 帮忙 is a separable verb — say 请你帮个忙 or 帮我一个忙, never *帮忙我.',
    examples: [
      {
        id: 'gr-l1-2-e1',
        hanzi: '一飞给我打电话了，让我来接你们。',
        pinyin: 'Yīfēi gěi wǒ dǎ diànhuà le, ràng wǒ lái jiē nǐmen.',
        arabic: 'Yifei called me and asked me to pick you up.',
      },
      {
        id: 'gr-l1-2-e2',
        hanzi: '好的，那我给他打个电话。',
        pinyin: 'Hǎo de, nà wǒ gěi tā dǎ gè diànhuà.',
        arabic: "Okay, then I'll give him a call.",
      },
      {
        id: 'gr-l1-2-e3',
        hanzi: '你让他进来吧，外面太冷了。',
        pinyin: 'Nǐ ràng tā jìnlái ba, wàimiàn tài lěng le.',
        arabic: "Let him come in; it's too cold outside.",
      },
    ],
  },

  // =========================================================================
  // Chapter 2 — Let's Take a Taxi to Peking University Instead (还是打车去北大吧)
  // =========================================================================
  {
    id: 'gr-l2-1',
    lessonId: 2,
    lessonLabelZh: '第2课',
    titleAr: 'Making Suggestions with 还是……吧 & Negative Imperatives with 别……了',
    titleZh: '“还是……吧”与“别……了”',
    formula: 'Subject + 还是 + Verb Phrase + 吧  |  别 + Verb + 了',
    explanationAr:
      'Used as an adverb (usually with 吧), 还是 means "had better / let’s ... instead" after weighing options. 别……了 expresses a gentle command or advice to stop or avoid doing something.',
    examTrapTipAr:
      'Exam Tip: Do not confuse adverbial 还是 ("had better", in statements ending with 吧) with conjunction 还是 ("or", in choice questions in Chapter 10).',
    examples: [
      {
        id: 'gr-l2-1-e1',
        hanzi: '车站太远了，我们还是打车去吧。',
        pinyin: 'Chēzhàn tài yuǎn le, wǒmen háishi dǎchē qù ba.',
        arabic: "The station is too far; let's take a taxi instead.",
      },
      {
        id: 'gr-l2-1-e2',
        hanzi: '还是别看电影了，北京大学就很好看！',
        pinyin: 'Háishi bié kàn diànyǐng le, Běijīng Dàxué jiù hěn hǎokàn!',
        arabic: 'Better not watch a movie after all—Peking University itself is great to see!',
      },
    ],
  },
  {
    id: 'gr-l2-2',
    lessonId: 2,
    lessonLabelZh: '第2课',
    titleAr: 'Large Numbers with 万 (wàn) & Measure Words 名 / 间',
    titleZh: '“万”及量词“名”“间”',
    formula: 'Number + 万/千 + 多 + Measure Word + Noun',
    explanationAr:
      'Chinese groups large numbers by ten-thousands: 四万 (40,000), 三千多 (over 3,000). Use 名 as a formal measure word for people (学生, 老师) and 间 for rooms (教室, 房间).',
    examTrapTipAr:
      'Exam Tip: For numbers ending in 十, 百, 千, or 万, place 多 BEFORE the measure word (四万多名学生, 三千多名外国学生), not after the noun.',
    examples: [
      {
        id: 'gr-l2-2-e1',
        hanzi: '北京大学有四万多名学生呢！',
        pinyin: 'Běijīng Dàxué yǒu sì wàn duō míng xuésheng ne!',
        arabic: 'Peking University has over forty thousand students!',
      },
      {
        id: 'gr-l2-2-e2',
        hanzi: '那边就有一间教室，我们去看一下吧。',
        pinyin: 'Nàbiān jiù yǒu yì jiān jiàoshì, wǒmen qù kàn yíxià ba.',
        arabic: "There is a classroom right over there; let's go take a look.",
      },
      {
        id: 'gr-l2-2-e3',
        hanzi: '她是白家月，她现在还是一名学生。',
        pinyin: 'Tā shì Bái Jiāyuè, tā xiànzài hái shì yì míng xuésheng.',
        arabic: 'She is Bai Jiayue, and she is still a student now.',
      },
    ],
  },

  // =========================================================================
  // Chapter 3 — I Want to Visit Xi'an (我想去西安旅游)
  // =========================================================================
  {
    id: 'gr-l3-1',
    lessonId: 3,
    lessonLabelZh: '第3课',
    titleAr: 'Resultative Complements: Verb + 完 / 好',
    titleZh: '结果补语“完”“好”',
    formula: 'Verb + 完 / 好 (+ 了)  |  没(有) + Verb + 完 / 好',
    explanationAr:
      'Attach 完 ("finished") or 好 ("completed satisfactorily / ready") directly after a verb to indicate the result of the action. Negate resultative complements with 没(有), never 不 (except in future/hypothetical contexts).',
    examTrapTipAr:
      'Exam Tip: Never put an object between the verb and its result complement. Say 没做完工作 or 工作没做完, never *没做工作完.',
    examples: [
      {
        id: 'gr-l3-1-e1',
        hanzi: '工作太多了，下班的时候没做完。',
        pinyin: 'Gōngzuò tài duō le, xiàbān de shíhou méi zuò wán.',
        arabic: "There was too much work, and I didn't finish it when I got off work.",
      },
      {
        id: 'gr-l3-1-e2',
        hanzi: '吃个苹果吧，我都洗好了。',
        pinyin: 'Chī gè píngguǒ ba, wǒ dōu xǐ hǎo le.',
        arabic: "Have an apple; I've already washed them all.",
      },
    ],
  },
  {
    id: 'gr-l3-2',
    lessonId: 3,
    lessonLabelZh: '第3课',
    titleAr: 'Every (每……都……) & Simple Directional Verbs 回来 / 回去 / 出去',
    titleZh: '“每……都……”与趋向动词',
    formula: '每 + (Measure/Time) + Noun + 都 + Verb  |  回/出 + 来/去',
    explanationAr:
      '每 ("every/each") almost always pairs with 都 before the verb. Directional verbs combine a direction (回 return, 出 go out) with 来 (towards the speaker) or 去 (away from the speaker).',
    examTrapTipAr:
      'Exam Tip: When a sentence uses 每 (每天, 每周), check that 都 is placed BEFORE the verb (他每天都去游泳). Also match 来/去 to the speaker’s location!',
    examples: [
      {
        id: 'gr-l3-2-e1',
        hanzi: '他每天都去游泳。',
        pinyin: 'Tā měitiān dōu qù yóuyǒng.',
        arabic: 'He goes swimming every day.',
      },
      {
        id: 'gr-l3-2-e2',
        hanzi: '今天回来这么晚啊！',
        pinyin: 'Jīntiān huílái zhème wǎn a!',
        arabic: 'You came back so late today!',
      },
      {
        id: 'gr-l3-2-e3',
        hanzi: '下雨了，我们回去吧。',
        pinyin: 'Xiàyǔ le, wǒmen huíqù ba.',
        arabic: "It started raining; let's go back.",
      },
    ],
  },

  // =========================================================================
  // Chapter 4 — You Look Pretty Good in Red (你穿红色的很好看)
  // =========================================================================
  {
    id: 'gr-l4-1',
    lessonId: 4,
    lessonLabelZh: '第4课',
    titleAr: 'Experiential Aspect Particle 过 (guo)',
    titleZh: '动态助词“过”',
    formula: 'Subject + Verb + 过 + Object  |  Subject + 没(有) + Verb + 过 + Object',
    explanationAr:
      'Placed immediately after a verb, 过 (neutral tone guo) expresses that someone has had a past experience at least once. Unlike 了, the action is completely in the past and does not continue into the present.',
    examTrapTipAr:
      'Exam Tip: Always keep 过 in the negative form: 没来过 (NOT *没来 and NOT *不来过). When negating 了 you drop 了 (没去), but when negating 过 you MUST keep 过 (没去过)!',
    examples: [
      {
        id: 'gr-l4-1-e1',
        hanzi: '妈妈，我们来过这家商场吗？',
        pinyin: 'Māma, wǒmen lái guo zhè jiā shāngchǎng ma?',
        arabic: 'Mom, have we been to this shopping mall before?',
      },
      {
        id: 'gr-l4-1-e2',
        hanzi: '没来过，这是新开的。',
        pinyin: 'Méi lái guo, zhè shì xīn kāi de.',
        arabic: "We haven't been here before; it just opened.",
      },
    ],
  },
  {
    id: 'gr-l4-2',
    lessonId: 4,
    lessonLabelZh: '第4课',
    titleAr: 'Cause & Effect (因为……所以……) and Adverb 更 (gèng)',
    titleZh: '“因为……所以……”与“更”',
    formula: '因为 + Reason, 所以 + Result  |  A + 更 + Adjective',
    explanationAr:
      'Unlike English (which forbids "because...so"), Mandarin naturally pairs 因为 ("because") and 所以 ("therefore") in the same sentence. 更 ("even more") intensifies an adjective when comparing against another option.',
    examTrapTipAr:
      'Exam Tip: Never mix 因为 with 但是, or 虽然 with 所以! Match 因为→所以 (cause→effect) and 虽然→但是 (concession→contrast).',
    examples: [
      {
        id: 'gr-l4-2-e1',
        hanzi: '因为红色的很好看，所以我买了一条红色的裤子。',
        pinyin: 'Yīnwèi hóngsè de hěn hǎokàn, suǒyǐ wǒ mǎi le yì tiáo hóngsè de kùzi.',
        arabic: 'Because the red one looks great, I bought a pair of red pants.',
      },
      {
        id: 'gr-l4-2-e2',
        hanzi: '我觉得黑色的比白色的更好看。',
        pinyin: 'Wǒ juéde hēisè de bǐ báisè de gèng hǎokàn.',
        arabic: 'I think the black one looks even better than the white one.',
      },
    ],
  },

  // =========================================================================
  // Chapter 5 — Visiting a Chinese Friend's Home for the First Time (第一次去中国朋友家)
  // =========================================================================
  {
    id: 'gr-l5-1',
    lessonId: 5,
    lessonLabelZh: '第5课',
    titleAr: 'Directional Complements: 上来 / 下来 / 上去 / 下去 / 进来',
    titleZh: '趋向补语“上来、下来、上去、下去、进来”',
    formula: '上 / 下 / 进 / 出 + 来 (towards speaker) / 去 (away from speaker)',
    explanationAr:
      'The first character states the vertical or spatial direction (上 up, 下 down, 进 in, 出 out), while the second character anchors perspective: 来 moves TOWARDS the speaker, and 去 moves AWAY from the speaker.',
    examTrapTipAr:
      'Exam Tip: Always ask "Where is the speaker standing?" If the speaker is downstairs calling upstairs, they say 快下来吧 ("come down to me") and 我不上去了 ("I won’t go up to you").',
    examples: [
      {
        id: 'gr-l5-1-e1',
        hanzi: '家月，快下来吧，第一次去中国朋友家，别晚了。',
        pinyin: 'Jiāyuè, kuài xiàlái ba, dì-yī cì qù Zhōngguó péngyou jiā, bié wǎn le.',
        arabic: "Jiayue, hurry and come down—it's our first time visiting a Chinese friend's home, don't be late.",
      },
      {
        id: 'gr-l5-1-e2',
        hanzi: '还有时间，你上来吧。',
        pinyin: 'Hái yǒu shíjiān, nǐ shànglái ba.',
        arabic: "There's still time; come on up.",
      },
      {
        id: 'gr-l5-1-e3',
        hanzi: '我不上去了，就在下面等你。',
        pinyin: 'Wǒ bú shàngqù le, jiù zài xiàmiàn děng nǐ.',
        arabic: "I'm not going up; I'll just wait for you downstairs.",
      },
    ],
  },
  {
    id: 'gr-l5-2',
    lessonId: 5,
    lessonLabelZh: '第5课',
    titleAr: 'Preposition 跟 (gēn) & Time Phrase 一会儿 (yíhuìr)',
    titleZh: '介词“跟”与“一会儿”',
    formula: 'Subject + 跟 + Person + (一起) + Verb  |  一会儿 + Verb / Verb + 一会儿',
    explanationAr:
      '跟 means "with" when placed before a person + verb phrase (跟你一起走). 一会儿 before a verb means "in a little while / soon"; after a verb it indicates a short duration ("for a moment").',
    examTrapTipAr:
      'Exam Tip: Place 跟 + Person BEFORE the main verb (我跟朋友去酒店), never at the end of the sentence like English "go to the hotel with a friend".',
    examples: [
      {
        id: 'gr-l5-2-e1',
        hanzi: '我跟朋友一起去买了礼物和奶茶。',
        pinyin: 'Wǒ gēn péngyou yìqǐ qù mǎi le lǐwù hé nǎichá.',
        arabic: 'I went with a friend to buy gifts and milk tea.',
      },
      {
        id: 'gr-l5-2-e2',
        hanzi: '等一会儿，我马上就下来。',
        pinyin: 'Děng yíhuìr, wǒ mǎshàng jiù xiàlái.',
        arabic: "Wait a moment; I'll come right down.",
      },
    ],
  },

  // =========================================================================
  // Chapter 6 — Happy Birthday, Xiaoxue! (小雪，生日快乐！)
  // =========================================================================
  {
    id: 'gr-l6-1',
    lessonId: 6,
    lessonLabelZh: '第6课',
    titleAr: 'Adverbial Marker 地 (de) vs. Attributive 的 & Complement 得',
    titleZh: '结构助词“地”',
    formula: 'Adjective / Reduplicated Adj + 地 + Verb',
    explanationAr:
      '地 (de) connects a descriptive modifier (how an action is performed) to the verb that follows it—similar to English "-ly" (e.g., 高兴地打开礼物 "happily open the gift", 舒服地睡觉 "sleep comfortably").',
    examTrapTipAr:
      'Exam Tip: Memorize the three "de" positions: 的 + Noun (漂亮的画笔), 地 + Verb (高兴地说), Verb + 得 + Complement (画得很好).',
    examples: [
      {
        id: 'gr-l6-1-e1',
        hanzi: '小雪高兴地打开了生日礼物。',
        pinyin: 'Xiǎoxuě gāoxìng de dǎkāi le shēngrì lǐwù.',
        arabic: 'Xiaoxue happily opened her birthday gift.',
      },
      {
        id: 'gr-l6-1-e2',
        hanzi: '她安安静静地画了一幅画。',
        pinyin: 'Tā ān-ānjìngjìng de huà le yì fú huà.',
        arabic: 'She quietly drew a picture.',
      },
    ],
  },
  {
    id: 'gr-l6-2',
    lessonId: 6,
    lessonLabelZh: '第6课',
    titleAr: 'Verb 过 (guò, to Celebrate/Spend) & Reduplicated Adjectives (大大的)',
    titleZh: '动词“过”与形容词重叠',
    formula: '过 + 生日 / 过年  |  AA + 的 + Noun (大大的蛋糕)',
    explanationAr:
      'When pronounced in the 4th tone (guò) as a full verb, 过 means "to spend time / celebrate" (过生日, 过年). Doubling a single-syllable adjective with 的 (大大的, 长长的) adds warmth and vividness.',
    examTrapTipAr:
      'Exam Tip: Distinguish verb 过 (guò, before a holiday/birthday: 过生日) from aspect particle 过 (guo, after a verb: 吃过鱼). Also never add 很 before reduplicated adjectives (*很大大的蛋糕 is wrong).',
    examples: [
      {
        id: 'gr-l6-2-e1',
        hanzi: '好的！我再给她买个大大的生日蛋糕。',
        pinyin: 'Hǎo de! Wǒ zài gěi tā mǎi gè dàdà de shēngrì dàngāo.',
        arabic: "Okay! I'll also buy her a big birthday cake.",
      },
      {
        id: 'gr-l6-2-e2',
        hanzi: '我们今天给女儿过生日，做了鱼和肉。',
        pinyin: 'Wǒmen jīntiān gěi nǚér guò shēngrì, zuò le yú hé ròu.',
        arabic: 'We are celebrating our daughter’s birthday today and made fish and meat.',
      },
    ],
  },

  // =========================================================================
  // Chapter 7 — He Plays Basketball Very Well (他篮球打得很好)
  // =========================================================================
  {
    id: 'gr-l7-1',
    lessonId: 7,
    lessonLabelZh: '第7课',
    titleAr: 'Complement of Degree with 得 (de)',
    titleZh: '程度补语“得”',
    formula: 'Subject + (Object) + Verb + 得 + 很/非常 + Adj  |  V + O + V + 得 + Adj',
    explanationAr:
      'To evaluate how well or how fast someone performs an action, place 得 after the verb followed by an adverb + adjective. If the verb has an object (打篮球), either repeat the verb (打篮球打得很好) or move the object forward (他篮球打得很好).',
    examTrapTipAr:
      'Exam Tip: NEVER leave the object between the verb and 得! *他打篮球得很好 is one of the most frequent HSK 2 exam mistakes — always say 他篮球打得很好 or 他打篮球打得很好.',
    examples: [
      {
        id: 'gr-l7-1-e1',
        hanzi: '他篮球打得很好。',
        pinyin: 'Tā lánqiú dǎ de hěn hǎo.',
        arabic: 'He plays basketball very well.',
      },
      {
        id: 'gr-l7-1-e2',
        hanzi: '她游泳游得非常快。',
        pinyin: 'Tā yóuyǒng yóu de fēicháng kuài.',
        arabic: 'She swims extremely fast.',
      },
      {
        id: 'gr-l7-1-e3',
        hanzi: '我足球踢得不太好。',
        pinyin: 'Wǒ zúqiú tī de bú tài hǎo.',
        arabic: "I don't play soccer very well.",
      },
    ],
  },
  {
    id: 'gr-l7-2',
    lessonId: 7,
    lessonLabelZh: '第7课',
    titleAr: 'Directional Prepositions 从 (from) & 往 (towards)',
    titleZh: '介词“从”与“往”',
    formula: 'Subject + 从 + Starting Point + Verb  |  Subject + 往 + Direction + Verb',
    explanationAr:
      '从 marks where a movement or time period starts (从北京回来). 往 marks the direction towards which an action heads (往外跑, 往前走). Both prepositional phrases appear BEFORE the main verb.',
    examTrapTipAr:
      'Exam Tip: Use 打 for hand-played ball games (打篮球) and 踢 for foot-played games (踢足球). Do not place 从/往 after the verb.',
    examples: [
      {
        id: 'gr-l7-2-e1',
        hanzi: '安妮，你是什么时候从北京回来的？',
        pinyin: 'Ānnī, nǐ shì shénme shíhou cóng Běijīng huílái de?',
        arabic: 'Annie, when did you come back from Beijing?',
      },
      {
        id: 'gr-l7-2-e2',
        hanzi: '天中，你怎么一下课就往外跑？',
        pinyin: 'Tiānzhōng, nǐ zěnme yí xiàkè jiù wǎng wài pǎo?',
        arabic: 'Tianzhong, why did you run outside right after class ended?',
      },
    ],
  },

  // =========================================================================
  // Chapter 8 — Even Though You Forgot, I Remembered (虽然你忘了，但是我记得)
  // =========================================================================
  {
    id: 'gr-l8-1',
    lessonId: 8,
    lessonLabelZh: '第8课',
    titleAr: 'Comparative Sentences with 比 (bǐ)',
    titleZh: '“比”字句',
    formula: 'A + 比 + B + Adjective (+ 一点儿 / 多了)',
    explanationAr:
      'To state that A exceeds B in some quality, place 比 between A and B followed directly by the adjective. Negate a 比 sentence with 不比 (not *比不) or use 没有 (Chapter 9).',
    examTrapTipAr:
      'Exam Tip: NEVER put 很, 非常, or 真 directly before the adjective in a 比 sentence! *左边的比右边的很好看 is FALSE — use 左边的比右边的好看 or 更/多了.',
    examples: [
      {
        id: 'gr-l8-1-e1',
        hanzi: '我也觉得左边的比右边的好看。',
        pinyin: 'Wǒ yě juéde zuǒbian de bǐ yòubian de hǎokàn.',
        arabic: 'I also think the one on the left looks better than the one on the right.',
      },
      {
        id: 'gr-l8-1-e2',
        hanzi: '这个饭馆的菜比那个饭馆的好吃。',
        pinyin: 'Zhège fànguǎn de cài bǐ nàge fànguǎn de hǎochī.',
        arabic: "This restaurant's food is tastier than that restaurant's.",
      },
    ],
  },
  {
    id: 'gr-l8-2',
    lessonId: 8,
    lessonLabelZh: '第8课',
    titleAr: 'Concessive Complex Sentences: 虽然……，但是……',
    titleZh: '“虽然……，但是……”',
    formula: '虽然 + Clause 1, 但是 + Clause 2',
    explanationAr:
      '虽然 ("although/even though") introduces a conceded fact, and 但是 ("but/yet") introduces the contrasting result. Unlike English, Chinese uses BOTH conjunctions together in the same sentence.',
    examTrapTipAr:
      'Exam Tip: If the subject is shared, it can come before or after 虽然 (虽然他很忙，但是… / 他虽然很忙，但是…). Never pair 虽然 with 所以!',
    examples: [
      {
        id: 'gr-l8-2-e1',
        hanzi: '虽然你忘了，但是我记得。',
        pinyin: 'Suīrán nǐ wàng le, dànshì wǒ jìde.',
        arabic: 'Even though you forgot, I remembered.',
      },
      {
        id: 'gr-l8-2-e2',
        hanzi: '这部爱情片虽然有点儿长，但是很有意思。',
        pinyin: 'Zhè bù àiqíngpiàn suīrán yǒudiǎnr cháng, dànshì hěn yǒu yìsi.',
        arabic: 'Although this romance movie is a bit long, it is very interesting.',
      },
    ],
  },

  // =========================================================================
  // Chapter 9 — I'm Going to Buy a Cup of Bubble Tea (我去买杯奶茶)
  // =========================================================================
  {
    id: 'gr-l9-1',
    lessonId: 9,
    lessonLabelZh: '第9课',
    titleAr: 'Negative Comparisons with 没有……(那么) + Adj',
    titleZh: '“没有”比较句',
    formula: 'A + 没有 + B + (那么 / 这么) + Adjective',
    explanationAr:
      'The most natural way to say "A is not as [Adj] as B" in Mandarin is A 没有 B (那么) + Adj. Adding 那么 emphasizes the standard set by B.',
    examTrapTipAr:
      'Exam Tip: Do NOT use 不 to negate a standard comparison (*A 不比 B 高 means "A is not taller than B — maybe equal"). For "not as tall as", always use A 没有 B 那么高.',
    examples: [
      {
        id: 'gr-l9-1-e1',
        hanzi: '儿子的个子没有他那么高，穿上就不会太好看。',
        pinyin: 'Érzi de gèzi méiyǒu tā nàme gāo, chuān shàng jiù bú huì tài hǎokàn.',
        arabic: "Our son isn't as tall as him, so putting them on wouldn't look that good.",
      },
      {
        id: 'gr-l9-1-e2',
        hanzi: '今天没有昨天那么冷。',
        pinyin: 'Jīntiān méiyǒu zuótiān nàme lěng.',
        arabic: "Today isn't as cold as yesterday.",
      },
    ],
  },
  {
    id: 'gr-l9-2',
    lessonId: 9,
    lessonLabelZh: '第9课',
    titleAr: 'Expressing Distance with 离 (lí)',
    titleZh: '介词“离”表示距离',
    formula: 'Place A + 离 + Place B + 很近 / 很远 / 有点儿远',
    explanationAr:
      '离 ("away from") connects two locations to describe how close or far apart they are. It also works with time (离考试还有一周).',
    examTrapTipAr:
      'Exam Tip: Never use 从 for static distance! Say 咖啡店离这儿很近 (NOT *咖啡店从这儿很近).',
    examples: [
      {
        id: 'gr-l9-2-e1',
        hanzi: '咖啡店离这儿有点儿远。',
        pinyin: 'Kāfēidiàn lí zhèr yǒudiǎnr yuǎn.',
        arabic: 'The coffee shop is a bit far from here.',
      },
      {
        id: 'gr-l9-2-e2',
        hanzi: '这里离家很近，还是走路吧。',
        pinyin: 'Zhèlǐ lí jiā hěn jìn, háishi zǒulù ba.',
        arabic: "Here is very close to home—let's walk instead.",
      },
    ],
  },

  // =========================================================================
  // Chapter 10 — The Exam Is Coming (就要考试了)
  // =========================================================================
  {
    id: 'gr-l10-1',
    lessonId: 10,
    lessonLabelZh: '第10课',
    titleAr: 'Alternative Questions with 还是 (háishi) vs. Statements with 或者',
    titleZh: '选择疑问句“还是”',
    formula: '(是) + Option A + 还是 + Option B？',
    explanationAr:
      'Use 还是 ("or") to ask the listener to choose between two options. Because 还是 already turns the sentence into a question, never add 吗 at the end.',
    examTrapTipAr:
      'Exam Tip: NEVER put 吗 at the end of a 还是 question (*你喝茶还是喝咖啡吗？ is FALSE!). Use 还是 in questions and 或者 in declarative statements.',
    examples: [
      {
        id: 'gr-l10-1-e1',
        hanzi: '妈妈，是您准备考试还是我准备考试？',
        pinyin: 'Māma, shì nín zhǔnbèi kǎoshì háishi wǒ zhǔnbèi kǎoshì?',
        arabic: 'Mom, is it you getting ready for the exam or me?',
      },
      {
        id: 'gr-l10-1-e2',
        hanzi: '你坐公交车还是打车去学校？',
        pinyin: 'Nǐ zuò gōngjiāochē háishi dǎchē qù xuéxiào?',
        arabic: 'Are you taking the bus or taking a taxi to school?',
      },
    ],
  },
  {
    id: 'gr-l10-2',
    lessonId: 10,
    lessonLabelZh: '第10课',
    titleAr: 'Imminent Actions: 快要……了 / 就要……了',
    titleZh: '“快要……了”与“就要……了”',
    formula: 'Subject + 快要 + Verb + 了  |  (Specific Time) + 就要 + Verb + 了',
    explanationAr:
      'Both 快要……了 and 就要……了 express that something is about to happen very soon. When a specific time word (明天, 下周) appears in the sentence, use 就要……了.',
    examTrapTipAr:
      'Exam Tip: Classic HSK 2 trap — NEVER combine a specific time word with 快要! Say 明天就要考试了 (TRUE), NOT *明天快要考试了 (FALSE).',
    examples: [
      {
        id: 'gr-l10-2-e1',
        hanzi: '饭菜快要做好了，你叫弟弟一起去洗手吧。',
        pinyin: 'Fàncài kuàiyào zuò hǎo le, nǐ jiào dìdi yìqǐ qù xǐshǒu ba.',
        arabic: 'The meal is almost ready—tell your younger brother to go wash his hands together.',
      },
      {
        id: 'gr-l10-2-e2',
        hanzi: '下周就要考试了，这些词要好好看看。',
        pinyin: 'Xià zhōu jiùyào kǎoshì le, zhèxiē cí yào hǎohǎo kànkan.',
        arabic: 'The exam is coming next week; you need to review these words carefully.',
      },
    ],
  },

  // =========================================================================
  // Chapter 11 — I Like Chinese Food the Most (我最喜欢吃中国菜)
  // =========================================================================
  {
    id: 'gr-l11-1',
    lessonId: 11,
    lessonLabelZh: '第11课',
    titleAr: 'Continuous State Particle 着 (zhe)',
    titleZh: '动态助词“着”',
    formula: 'Subject + Verb + 着 (+ Object)  |  没(有) + Verb + 着',
    explanationAr:
      'Attached right after a verb, 着 (zhe) describes a sustained state, posture, or ongoing background condition (坐着 sitting, 开着 open, 下着雪 snowing).',
    examTrapTipAr:
      'Exam Tip: 着 shows an ongoing state/posture, NOT completed past experience (过). In negative sentences use 没(有) + Verb + 着 (门没开着).',
    examples: [
      {
        id: 'gr-l11-1-e1',
        hanzi: '那你在这儿坐着，我去开车，一会儿送你去医院。',
        pinyin: 'Nà nǐ zài zhèr zuòzhe, wǒ qù kāichē, yíhuìr sòng nǐ qù yīyuàn.',
        arabic: "Then sit here; I'll go get the car and take you to the hospital in a little while.",
      },
      {
        id: 'gr-l11-1-e2',
        hanzi: '现在路上车多，还下着雪，我开慢一点儿。',
        pinyin: 'Xiànzài lùshang chē duō, hái xiàzhe xuě, wǒ kāi màn yìdiǎnr.',
        arabic: "There's lots of traffic on the road now and it's still snowing, so I'll drive a bit slower.",
      },
    ],
  },
  {
    id: 'gr-l11-2',
    lessonId: 11,
    lessonLabelZh: '第11课',
    titleAr: 'Immediate Sequence (一……就……) & Superlative 最 (zuì)',
    titleZh: '“一……就……”与副词“最”',
    formula: 'Subject + 一 + Action 1 + 就 + Action 2  |  最 + Verb/Adj',
    explanationAr:
      '一……就…… means "as soon as Action 1 happens, Action 2 happens immediately" (一动就疼, 一下课就往外跑). 最 ("most") precedes adjectives or mental verbs like 喜欢 to express the superlative.',
    examTrapTipAr:
      'Exam Tip: When two clauses share the same subject, put the subject BEFORE 一 (我一动就疼). When there are two different subjects, place the second subject BEFORE 就 (我一进药店，他就看见我了).',
    examples: [
      {
        id: 'gr-l11-2-e1',
        hanzi: '我现在不能动，一动就疼。',
        pinyin: 'Wǒ xiànzài bù néng dòng, yí dòng jiù téng.',
        arabic: "I can't move right now—it hurts as soon as I move.",
      },
      {
        id: 'gr-l11-2-e2',
        hanzi: '我最喜欢吃中国菜。',
        pinyin: 'Wǒ zuì xǐhuan chī Zhōngguó cài.',
        arabic: 'I like eating Chinese food the most.',
      },
    ],
  },

  // =========================================================================
  // Chapter 12 — It's Much Colder Here Than in Beijing (这里比北京冷多了)
  // =========================================================================
  {
    id: 'gr-l12-1',
    lessonId: 12,
    lessonLabelZh: '第12课',
    titleAr: 'Specifying Degree in 比 Sentences (……多了 / ……一点儿)',
    titleZh: '“比”字句的程度补语',
    formula: 'A + 比 + B + Adjective + 多了 / 一点儿 / 得多',
    explanationAr:
      'To show a large or small difference in a 比 comparison, add 多了 ("much more") or 一点儿 ("a little more") AFTER the adjective—never before it.',
    examTrapTipAr:
      'Exam Tip: Always put 多了 or 一点儿 AFTER the adjective (比北京冷多了). Never say *比北京很冷 or *比北京多了冷!',
    examples: [
      {
        id: 'gr-l12-1-e1',
        hanzi: '我这里比北京冷多了，外边还正下着雪呢！',
        pinyin: 'Wǒ zhèlǐ bǐ Běijīng lěng duō le, wàibian hái zhèng xiàzhe xuě ne!',
        arabic: "It's much colder here than in Beijing, and it's snowing outside right now!",
      },
      {
        id: 'gr-l12-1-e2',
        hanzi: '坐地铁比坐公交车快一点儿。',
        pinyin: 'Zuò dìtiě bǐ zuò gōngjiāochē kuài yìdiǎnr.',
        arabic: 'Taking the subway is a little faster than taking the bus.',
      },
    ],
  },
  {
    id: 'gr-l12-2',
    lessonId: 12,
    lessonLabelZh: '第12课',
    titleAr: 'Ongoing Action 正……着……呢 & Advice with 多/少 + Verb',
    titleZh: '“正……着……呢”与“多/少 + 动词”',
    formula: '正 + Verb + 着 (+ Object) + 呢  |  多 / 少 + Verb (+ 点儿 + Noun)',
    explanationAr:
      '正……着……呢 vividly highlights an action happening right at this very moment. Placing 多 ("more") or 少 ("less") directly before a verb gives practical everyday advice.',
    examTrapTipAr:
      'Exam Tip: Remember to place 多/少 BEFORE the verb (多穿点儿衣服, 少出去), never after the verb (*穿多衣服 is unnatural in Mandarin).',
    examples: [
      {
        id: 'gr-l12-2-e1',
        hanzi: '天气不好，你去外面的时候多穿点儿衣服。',
        pinyin: 'Tiānqì bù hǎo, nǐ qù wàimiàn de shíhou duō chuān diǎnr yīfu.',
        arabic: "The weather isn't good; wear a bit more clothes when you go outside.",
      },
      {
        id: 'gr-l12-2-e2',
        hanzi: '一次多买点儿，阴天下雪什么的就少出去吧。',
        pinyin: 'Yí cì duō mǎi diǎnr, yīntiān xiàxuě shénme de jiù shǎo chūqù ba.',
        arabic: 'Buy a bit more at once, and go out less when it is cloudy or snowy.',
      },
    ],
  },

  // =========================================================================
  // Chapter 13 — We Love Attending Chinese Class (我们爱上中文课)
  // =========================================================================
  {
    id: 'gr-l13-1',
    lessonId: 13,
    lessonLabelZh: '第13课',
    titleAr: 'Expressing Possibility (可能) & Wishes (希望)',
    titleZh: '“可能”与“希望”',
    formula: 'Subject + 可能 + Verb/Adj  |  Subject + 希望 + Clause',
    explanationAr:
      '可能 ("maybe / probably") indicates uncertainty or likelihood and can appear before or after the subject. 希望 ("hope / wish") takes a clause expressing a hoped-for future state or outcome.',
    examTrapTipAr:
      'Exam Tip: Unlike English "hope to", 希望 takes a full subject-verb clause naturally (我希望花店还有漂亮的花). Do not confuse 可能 (possibility) with 可以 (permission).',
    examples: [
      {
        id: 'gr-l13-1-e1',
        hanzi: '现在买花的人多，希望花店还有漂亮的花。',
        pinyin: 'Xiànzài mǎi huā de rén duō, xīwàng huādiàn hái yǒu piàoliang de huā.',
        arabic: 'Many people are buying flowers now; I hope the flower shop still has pretty flowers.',
      },
      {
        id: 'gr-l13-1-e2',
        hanzi: '他今天没来上课，可能生病了。',
        pinyin: 'Tā jīntiān méi lái shàngkè, kěnéng shēngbìng le.',
        arabic: "He didn't come to class today; he might be sick.",
      },
    ],
  },
  {
    id: 'gr-l13-2',
    lessonId: 13,
    lessonLabelZh: '第13课',
    titleAr: 'Localizers 上面 / 里面 & Double-Object Verb 告诉',
    titleZh: '方位词“上面、里面”与动词“告诉”',
    formula: 'Noun + (的) + 上面 / 里面  |  Subject + 告诉 + Person + Fact',
    explanationAr:
      'Location words like 上面 ("on top of") and 里面 ("inside") follow the noun they refer to (在本子上面写, 它的里面). 告诉 ("tell") takes two objects directly without 给: 告诉 + Person + Message.',
    examTrapTipAr:
      'Exam Tip: Never add 给 after 告诉! Say 告诉我你的名字 (TRUE), NOT *告诉给我 (FALSE). Also note 笔 means both "pen" (Ch. 10) and "stroke of a character" (Ch. 13).',
    examples: [
      {
        id: 'gr-l13-2-e1',
        hanzi: '现在我来说，你们在本子上面写。',
        pinyin: 'Xiànzài wǒ lái shuō, nǐmen zài běnzi shàngmiàn xiě.',
        arabic: "Now I'll speak, and you write on your notebooks.",
      },
      {
        id: 'gr-l13-2-e2',
        hanzi: '“洗手间”的“间”字写错了，它的里面是“日”，不是“口”。',
        pinyin: '“Xǐshǒujiān” de “jiān” zì xiě cuò le, tā de lǐmiàn shì “rì”, bú shì “kǒu”.',
        arabic: "The character 'jiān' in 'restroom' is written wrong—inside it is 'rì', not 'kǒu'.",
      },
    ],
  },

  // =========================================================================
  // Chapter 14 — It's Boring to Celebrate the Spring Festival Alone (一个人过年多没意思啊)
  // =========================================================================
  {
    id: 'gr-l14-1',
    lessonId: 14,
    lessonLabelZh: '第14课',
    titleAr: 'Existential Sentences with Verb + 着',
    titleZh: '“动词 + 着”存现句',
    formula: 'Location + Verb + 着 + Indefinite Person/Thing',
    explanationAr:
      'To describe someone or something situated in a place (standing, sitting, wearing, holding), start with the Location (NO 在!), followed by Verb + 着 + an indefinite noun phrase (一个人, 一个黑色的包).',
    examTrapTipAr:
      'Exam Tip: Do NOT put 在 before the location in a Verb+着 existential sentence! Say 楼下站着一个人 (TRUE), NOT *在楼下站着一个人 (FALSE).',
    examples: [
      {
        id: 'gr-l14-1-e1',
        hanzi: '王老师，你家楼下站着一个人。',
        pinyin: 'Wáng lǎoshī, nǐ jiā lóuxià zhànzhe yí gè rén.',
        arabic: 'Teacher Wang, there is someone standing downstairs outside your home.',
      },
      {
        id: 'gr-l14-1-e2',
        hanzi: '那个人穿着黑色的裤子，手里还拿着一个黑色的包。',
        pinyin: 'Nàge rén chuānzhe hēisè de kùzi, shǒulǐ hái názhe yí gè hēisè de bāo.',
        arabic: 'That person is wearing black pants and holding a black bag in their hand.',
      },
    ],
  },
  {
    id: 'gr-l14-2',
    lessonId: 14,
    lessonLabelZh: '第14课',
    titleAr: 'Exclamations with 多 + Adj + 啊 & Polite Measure Word 位',
    titleZh: '感叹句“多……啊”与量词“位”',
    formula: 'Subject + 多 + Adjective + 啊！  |  这 / 那 + 位 (+ Noun)',
    explanationAr:
      '多 (duō) before an adjective with sentence-final 啊 expresses strong feeling ("how ...! / so ...!"). 位 (wèi) is the polite measure word for people when introducing or addressing guests and teachers.',
    examTrapTipAr:
      'Exam Tip: Do not confuse interrogative 多 (多高 "how tall?") with exclamatory 多……啊 (多没意思啊 "how boring!"). Use 位 only for people, never objects.',
    examples: [
      {
        id: 'gr-l14-2-e1',
        hanzi: '就要过年了，你一个人在这儿多没意思啊！',
        pinyin: 'Jiùyào guònián le, nǐ yí gè rén zài zhèr duō méi yìsi a!',
        arabic: 'Spring Festival is coming soon—how boring it is for you here all alone!',
      },
      {
        id: 'gr-l14-2-e2',
        hanzi: '一飞，你旁边这位是？',
        pinyin: 'Yīfēi, nǐ pángbiān zhè wèi shì?',
        arabic: 'Yifei, who is this person next to you?',
      },
    ],
  },

  // =========================================================================
  // Chapter 15 — I Want to Go to China Again (我想再去一次中国)
  // =========================================================================
  {
    id: 'gr-l15-1',
    lessonId: 15,
    lessonLabelZh: '第15课',
    titleAr: 'Repetition: 再 (zài, Future) vs. 又 (yòu, Past/Realized)',
    titleZh: '副词“再”与“又”',
    formula: '想 / 要 + 再 + Verb + Number + 次  |  又 + Verb + 了',
    explanationAr:
      'Both 再 and 又 mean "again", but they split cleanly by time: use 再 for an action that has NOT happened yet (future plans, wishes, requests), and 又 for a repeated action that has ALREADY happened.',
    examTrapTipAr:
      'Exam Tip: Classic HSK 2 test pair! 我想再去一次中国 (future wish → 再) vs. 昨天他又迟到了 (past fact → 又). Never say *我想又去一次中国.',
    examples: [
      {
        id: 'gr-l15-1-e1',
        hanzi: '我很想去中国，虽然去过一次，但是很想再去一次。',
        pinyin: 'Wǒ hěn xiǎng qù Zhōngguó, suīrán qù guo yí cì, dànshì hěn xiǎng zài qù yí cì.',
        arabic: "I really want to go to China; although I've been once, I really want to go again.",
      },
      {
        id: 'gr-l15-1-e2',
        hanzi: '考完试了，我现在可以出国旅游了。',
        pinyin: 'Kǎo wán shì le, wǒ xiànzài kěyǐ chūguó lǚyóu le.',
        arabic: 'The exam is over, and now I can travel abroad.',
      },
    ],
  },
  {
    id: 'gr-l15-2',
    lessonId: 15,
    lessonLabelZh: '第15课',
    titleAr: 'Two-Syllable Verb Reduplication (ABAB) & 好像 (seem / be like)',
    titleZh: '双音节动词重叠与“好像”',
    formula: 'AB → ABAB (介绍介绍)  |  A + 好像 + B (一样)',
    explanationAr:
      'Doubling a two-syllable verb in ABAB form (介绍介绍, 休息休息, 准备准备) softens the tone ("give a bit of an introduction / take a quick rest"). 好像 expresses resemblance or impression ("seem / look like").',
    examTrapTipAr:
      'Exam Tip: Two-syllable VERBS reduplicate as ABAB (介绍介绍, NOT *介介绍绍), whereas two-syllable ADJECTIVES reduplicate as AABB (高高兴兴).',
    examples: [
      {
        id: 'gr-l15-2-e1',
        hanzi: '我的高中同学就在颐和园上班，可以让他给你好好介绍介绍。',
        pinyin: 'Wǒ de gāozhōng tóngxué jiù zài Yíhé Yuán shàngbān, kěyǐ ràng tā gěi nǐ hǎohǎo jièshào jièshào.',
        arabic: 'My high school classmate works at the Summer Palace; we can have him give you a good introduction.',
      },
      {
        id: 'gr-l15-2-e2',
        hanzi: '飞机在天上飞，好像一只大鸟。',
        pinyin: 'Fēijī zài tiānshàng fēi, hǎoxiàng yì zhī dà niǎo.',
        arabic: 'The airplane flies in the sky, looking just like a big bird.',
      },
    ],
  },
];
