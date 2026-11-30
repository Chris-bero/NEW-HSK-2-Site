export interface ReadingDialogueLine {
  speaker: string;
  hanzi: string;
  pinyin: string;
}

export interface ReadingComprehensionItem {
  id: string;
  chapterId: number;
  format: 'dialogue' | 'passage';
  dialogueLines?: ReadingDialogueLine[];
  passageHanzi?: string;
  passagePinyin?: string;
  questionEn: string;
  correctOption: string;
  distractors: [string, string, string];
  explanation: string;
}

/**
 * 60 authentic HSK 2 3.0 Reading & Dialogue Comprehension items (4 per chapter × 15 chapters)
 * aligned directly with the vocabulary, characters, and grammar patterns in chaptersData.ts.
 */
export const READING_COMPREHENSION_DATA: ReadingComprehensionItem[] = [
  // =========================================================================
  // Chapter 1 — She Treated Us to Peking Duck (她请我们吃了北京烤鸭)
  // =========================================================================
  {
    id: 'rc-c1-1',
    chapterId: 1,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '请问，您是王一飞老师的姐姐吗？', pinyin: 'Qǐngwèn, nín shì Wáng Yīfēi lǎoshī de jiějie ma?' },
      { speaker: 'B', hanzi: '是的，一飞给我打电话了，让我来接你们。', pinyin: 'Shì de, Yīfēi gěi wǒ dǎ diànhuà le, ràng wǒ lái jiē nǐmen.' },
    ],
    questionEn: 'Why did Speaker B come to meet Speaker A?',
    correctOption: 'Teacher Wang Yifei called her and asked her to pick them up.',
    distractors: [
      'Speaker A called her to ask about Peking Duck restaurants.',
      'She works at the same university as Speaker A.',
      'She happened to be traveling in Beijing on vacation.',
    ],
    explanation: 'Speaker B says "一飞给我打电话了，让我来接你们" ("Yifei called me and asked me to pick you up").',
  },
  {
    id: 'rc-c1-2',
    chapterId: 1,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '喂，家月，你明天有时间吗？我想请你帮个忙。', pinyin: 'Wèi, Jiāyuè, nǐ míngtiān yǒu shíjiān ma? Wǒ xiǎng qǐng nǐ bāng gè máng.' },
      { speaker: 'B', hanzi: '不好意思，天中，我已经到北京了。你可以叫李文帮忙。', pinyin: 'Bù hǎoyìsi, Tiānzhōng, wǒ yǐjīng dào Běijīng le. Nǐ kěyǐ jiào Lǐ Wén bāngmáng.' },
    ],
    questionEn: 'Why can Jiayue NOT help Tianzhong tomorrow?',
    correctOption: 'She has already arrived in Beijing.',
    distractors: [
      'She is busy teaching Chinese at school.',
      'She does not understand what Tianzhong means.',
      'She is going to the airport to meet Li Wen.',
    ],
    explanation: 'Jiayue apologizes ("不好意思") because she has already arrived in Beijing ("我已经到北京了") and suggests asking Li Wen.',
  },
  {
    id: 'rc-c1-3',
    chapterId: 1,
    format: 'passage',
    passageHanzi: '我们不是第一次来北京，这次是来旅游的。王老师的姐姐对我们很好，请我们吃了北京烤鸭，还说我们有事就找她。',
    passagePinyin: 'Wǒmen bú shì dì-yī cì lái Běijīng, zhè cì shì lái lǚyóu de. Wáng lǎoshī de jiějie duì wǒmen hěn hǎo, qǐng wǒmen chī le Běijīng Kǎoyā, hái shuō wǒmen yǒushì jiù zhǎo tā.',
    questionEn: 'Which statement is true according to the passage?',
    correctOption: 'They have been to Beijing before and came for travel this time.',
    distractors: [
      'This is their very first trip to Beijing.',
      'They treated Teacher Wang’s sister to Peking Duck.',
      'Teacher Wang’s sister is too busy to help them this week.',
    ],
    explanation: '"不是第一次来北京，这次是来旅游的" states they have visited before and came to travel this time.',
  },
  {
    id: 'rc-c1-4',
    chapterId: 1,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '你介绍一下你的新朋友吧，她每天几点起床？', pinyin: 'Nǐ jièshào yíxià nǐ de xīn péngyou ba, tā měitiān jǐ diǎn qǐchuáng?' },
      { speaker: 'B', hanzi: '她有时七点起床，有时八点起床。', pinyin: 'Tā yǒushí qī diǎn qǐchuáng, yǒushí bā diǎn qǐchuáng.' },
    ],
    questionEn: 'What does Speaker B say about the new friend?',
    correctOption: 'She gets up at 7:00 sometimes and at 8:00 other times.',
    distractors: [
      'She wakes up at 7:00 every single morning.',
      'She wakes up before 6:00 to go to school.',
      'Speaker B does not know when she wakes up.',
    ],
    explanation: '"有时七点起床，有时八点起床" means "sometimes at 7, sometimes at 8".',
  },

  // =========================================================================
  // Chapter 2 — Let's Take a Taxi to Peking University Instead (还是打车去北大吧)
  // =========================================================================
  {
    id: 'rc-c2-1',
    chapterId: 2,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '请问，这儿有到北京大学的公交车吗？', pinyin: 'Qǐngwèn, zhèr yǒu dào Běijīng Dàxué de gōngjiāochē ma?' },
      { speaker: 'B', hanzi: '有，但车站有点儿远。', pinyin: 'Yǒu, dàn chēzhàn yǒudiǎnr yuǎn.' },
      { speaker: 'A', hanzi: '车站太远了，安妮，我们还是打车去吧。', pinyin: 'Chēzhàn tài yuǎn le, Ānnī, wǒmen háishi dǎchē qù ba.' },
    ],
    questionEn: 'How do they decide to go to Peking University?',
    correctOption: 'By taking a taxi, because the bus stop is too far.',
    distractors: [
      'By taking the bus right outside the gate.',
      'By walking, because Peking University is very close.',
      'By subway, because taxis are too expensive.',
    ],
    explanation: 'Because the bus stop is too far ("车站太远了"), Speaker A suggests "我们还是打车去吧" ("let’s take a taxi instead").',
  },
  {
    id: 'rc-c2-2',
    chapterId: 2,
    format: 'passage',
    passageHanzi: '网上说北京大学有四万多名学生，其中还有三千多名外国学生。今天学校里人真多啊！',
    passagePinyin: 'Wǎngshang shuō Běijīng Dàxué yǒu sì wàn duō míng xuésheng, qízhōng hái yǒu sān qiān duō míng wàiguó xuésheng. Jīntiān xuéxiào lǐ rén zhēn duō a!',
    questionEn: 'How many international students does Peking University have according to the passage?',
    correctOption: 'Over 3,000 international students.',
    distractors: [
      'Over 40,000 international students.',
      'About 4,000 students in total.',
      'Fewer than 300 international students.',
    ],
    explanation: 'Total students = 四万多名 (40,000+); foreign/international students = 三千多名 (3,000+).',
  },
  {
    id: 'rc-c2-3',
    chapterId: 2,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '他们卖的电影票也很便宜，我们看电影吧？', pinyin: 'Tāmen mài de diànyǐngpiào yě hěn piányi, wǒmen kàn diànyǐng ba?' },
      { speaker: 'B', hanzi: '还是别看电影了，北京大学就很好看！', pinyin: 'Háishi bié kàn diànyǐng le, Běijīng Dàxué jiù hěn hǎokàn!' },
    ],
    questionEn: 'What does Speaker B prefer to do?',
    correctOption: 'Skip the movie and enjoy sightseeing at Peking University.',
    distractors: [
      'Buy cheap movie tickets online right away.',
      'Go home early because the campus is crowded.',
      'Watch a movie after visiting the second classroom.',
    ],
    explanation: '"还是别看电影了，北京大学就很好看" means "better not watch a movie—Peking University itself is great to see".',
  },
  {
    id: 'rc-c2-4',
    chapterId: 2,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '请问第二间教室在哪儿？', pinyin: 'Qǐngwèn dì-èr jiān jiàoshì zài nǎr?' },
      { speaker: 'B', hanzi: '那边就有一间教室，第二间在它旁边。', pinyin: 'Nàbiān jiù yǒu yì jiān jiàoshì, dì-èr jiān zài tā pángbiān.' },
    ],
    questionEn: 'What is Speaker A looking for?',
    correctOption: 'The second classroom.',
    distractors: [
      'The bus station to Peking University.',
      'The ticket office for movies.',
      'A foreign student named Bai Jiayue.',
    ],
    explanation: 'Speaker A asks "请问第二间教室在哪儿？" ("Where is the second classroom?").',
  },

  // =========================================================================
  // Chapter 3 — I Want to Visit Xi'an (我想去西安旅游)
  // =========================================================================
  {
    id: 'rc-c3-1',
    chapterId: 3,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '今天回来这么晚啊！', pinyin: 'Jīntiān huílái zhème wǎn a!' },
      { speaker: 'B', hanzi: '工作太多了，下班的时候没做完。', pinyin: 'Gōngzuò tài duō le, xiàbān de shíhou méi zuò wán.' },
    ],
    questionEn: 'Why did Speaker B return home so late today?',
    correctOption: 'There was too much work and it was not finished by quitting time.',
    distractors: [
      'They went swimming after getting off work.',
      'They got caught in heavy rain at the bus stop.',
      'They went out to play with friends after work.',
    ],
    explanation: '"工作太多了，下班的时候没做完" explains they stayed late because they had not finished their work.',
  },
  {
    id: 'rc-c3-2',
    chapterId: 3,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '我们去西安旅游，怎么样？', pinyin: 'Wǒmen qù Xī’ān lǚyóu, zěnmeyàng?' },
      { speaker: 'B', hanzi: '为什么想去西安？', pinyin: 'Wèi shénme xiǎng qù Xī’ān?' },
      { speaker: 'A', hanzi: '我看了看网上的介绍，这个时候去西安很不错！', pinyin: 'Wǒ kàn le kàn wǎngshang de jièshào, zhège shíhou qù Xī’ān hěn búcuò!' },
    ],
    questionEn: 'Why does Speaker A recommend visiting Xi’an now?',
    correctOption: 'Online introductions say this time of year is great for visiting Xi’an.',
    distractors: [
      'Their parents live near Xi’an station.',
      'Plane tickets to Xi’an are free this month.',
      'They already visited Xi’an last week.',
    ],
    explanation: 'Speaker A checked online ("看了看网上的介绍") and saw this season is great ("很不错") for Xi’an.',
  },
  {
    id: 'rc-c3-3',
    chapterId: 3,
    format: 'passage',
    passageHanzi: '桌子上放着洗好的苹果，妈妈让我自己拿。不过我先去洗洗手再吃。明天爸爸开车送我去车站。',
    passagePinyin: 'Zhuōzi shàng fàngzhe xǐ hǎo de píngguǒ, māma ràng wǒ zìjǐ ná. Búguò wǒ xiān qù xǐxi shǒu zài chī. Míngtiān bàba kāichē sòng wǒ qù chēzhàn.',
    questionEn: 'What will the narrator do right before eating an apple?',
    correctOption: 'Wash their hands first.',
    distractors: [
      'Wash the apples on the table.',
      'Ask Mom to bring the apples over.',
      'Drive to the station with Dad.',
    ],
    explanation: 'The apples are already washed ("洗好的苹果"), and the narrator says "先去洗洗手再吃" ("wash hands first, then eat").',
  },
  {
    id: 'rc-c3-4',
    chapterId: 3,
    format: 'passage',
    passageHanzi: '走这么长时间，真有点儿累了，而且外面下雨了，我们还是回去休息吧。',
    passagePinyin: 'Zǒu zhème cháng shíjiān, zhēn yǒudiǎnr lèi le, érqiě wàimiàn xiàyǔ le, wǒmen háishi huíqù xiūxi ba.',
    questionEn: 'Why does the speaker suggest going back?',
    correctOption: 'They are tired from walking a long time and it started raining.',
    distractors: [
      'They forgot to finish their homework at home.',
      'They need to meet someone at the airport.',
      'The restaurant is already closed.',
    ],
    explanation: '"走这么长时间，真有点儿累了" (tired from walking long) and "下雨了" (it started raining) are the two reasons.',
  },

  // =========================================================================
  // Chapter 4 — You Look Pretty Good in Red (你穿红色的很好看)
  // =========================================================================
  {
    id: 'rc-c4-1',
    chapterId: 4,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '妈妈，我们来过这家商场吗？', pinyin: 'Māma, wǒmen lái guo zhè jiā shāngchǎng ma?' },
      { speaker: 'B', hanzi: '没来过，这是新开的。我们进去看看吧。', pinyin: 'Méi lái guo, zhè shì xīn kāi de. Wǒmen jìnqù kànkan ba.' },
    ],
    questionEn: 'What do we learn about the shopping mall?',
    correctOption: 'It recently opened and they have never visited it before.',
    distractors: [
      'They come here every weekend to buy clothes.',
      'It is closing soon so they cannot go inside.',
      'It only sells schoolbags and books.',
    ],
    explanation: '"没来过，这是新开的" means they have not been there before because it is newly opened.',
  },
  {
    id: 'rc-c4-2',
    chapterId: 4,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '妈妈，我想买这条白色的裤子。', pinyin: 'Māma, wǒ xiǎng mǎi zhè tiáo báisè de kùzi.' },
      { speaker: 'B', hanzi: '你试试那条红色的吧，你穿红色的更好看！', pinyin: 'Nǐ shìshi nà tiáo hóngsè de ba, nǐ chuān hóngsè de gèng hǎokàn!' },
    ],
    questionEn: 'Which color does Mom think looks even better on Speaker A?',
    correctOption: 'Red.',
    distractors: ['White.', 'Black.', 'Green.'],
    explanation: 'Mom recommends trying the red pair: "你穿红色的更好看" ("you look even better in red").',
  },
  {
    id: 'rc-c4-3',
    chapterId: 4,
    format: 'passage',
    passageHanzi: '因为绿色和黑色的书包都很不错，我试了半天，最后还是买了黑色的，因为黑色更不容易脏。',
    passagePinyin: 'Yīnwèi lǜsè hé hēisè de shūbāo dōu hěn búcuò, wǒ shì le bàntiān, zuìhòu háishi mǎi le hēisè de, yīnwèi hēisè gèng bù róngyì zāng.',
    questionEn: 'Which schoolbag did the speaker finally buy?',
    correctOption: 'The black schoolbag.',
    distractors: [
      'The green schoolbag.',
      'Both the green and black schoolbags.',
      'Neither—they decided to buy pants instead.',
    ],
    explanation: '"最后还是买了黑色的" clearly states they bought the black one.',
  },
  {
    id: 'rc-c4-4',
    chapterId: 4,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '这条裤子颜色很好看，所以买的人很多。', pinyin: 'Zhè tiáo kùzi yánsè hěn hǎokàn, suǒyǐ mǎi de rén hěn duō.' },
      { speaker: 'B', hanzi: '我们过去试试吧，看看合适不合适。', pinyin: 'Wǒmen guòqù shìshi ba, kànkan héshì bù héshì.' },
    ],
    questionEn: 'Why are many people buying these pants?',
    correctOption: 'Because the color looks very nice.',
    distractors: [
      'Because they are the cheapest pants in the mall.',
      'Because the store is moving tomorrow.',
      'Because they come with a free schoolbag.',
    ],
    explanation: '"颜色很好看，所以买的人很多" links the popular demand directly to the attractive color.',
  },

  // =========================================================================
  // Chapter 5 — Visiting a Chinese Friend's Home for the First Time (第一次去中国朋友家)
  // =========================================================================
  {
    id: 'rc-c5-1',
    chapterId: 5,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '家月，快下来吧，第一次去中国朋友家，别晚了。', pinyin: 'Jiāyuè, kuài xiàlái ba, dì-yī cì qù Zhōngguó péngyou jiā, bié wǎn le.' },
      { speaker: 'B', hanzi: '还有时间，你上来吧。', pinyin: 'Hái yǒu shíjiān, nǐ shànglái ba.' },
      { speaker: 'A', hanzi: '我不上去了，就在下面等你。', pinyin: 'Wǒ bú shàngqù le, jiù zài xiàmiàn děng nǐ.' },
    ],
    questionEn: 'Where is Speaker A right now?',
    correctOption: 'Downstairs, waiting for Jiayue to come down.',
    distractors: [
      'Upstairs inside Jiayue’s room.',
      'Already at the Chinese friend’s house.',
      'At a milk tea shop across the street.',
    ],
    explanation: 'Speaker A says "快下来吧" ("come down") and "就在下面等你" ("waiting for you right downstairs").',
  },
  {
    id: 'rc-c5-2',
    chapterId: 5,
    format: 'passage',
    passageHanzi: '这是我第一次去中国朋友家，我准备了一些礼物，还买了两杯奶茶。朋友的爷爷奶奶非常热情，请我快进来坐。',
    passagePinyin: 'Zhè shì wǒ dì-yī cì qù Zhōngguó péngyou jiā, wǒ zhǔnbèi le yìxiē lǐwù, hái mǎi le liǎng bēi nǎichá. Péngyou de yéye nǎinai fēicháng rèqíng, qǐng wǒ kuài jìnlái zuò.',
    questionEn: 'What did the narrator bring to the Chinese friend’s house?',
    correctOption: 'Some gifts and two cups of milk tea.',
    distractors: [
      'A birthday cake and paintbrushes.',
      'Peking Duck and apples.',
      'Only a bouquet of flowers.',
    ],
    explanation: '"准备了一些礼物，还买了两杯奶茶" lists gifts and two cups of milk tea.',
  },
  {
    id: 'rc-c5-3',
    chapterId: 5,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '酒店离这儿远吗？我们怎么去？', pinyin: 'Jiǔdiàn lí zhèr yuǎn ma? Wǒmen zěnme qù?' },
      { speaker: 'B', hanzi: '不远，一会儿你跟我一起走过去就行了。', pinyin: 'Bù yuǎn, yíhuìr nǐ gēn wǒ yìqǐ zǒu guòqù jiù xíng le.' },
    ],
    questionEn: 'How will they get to the hotel?',
    correctOption: 'They will walk there together in a little while.',
    distractors: [
      'They will take a taxi because it is far.',
      'Speaker A will go alone right now.',
      'They will take the bus from the next station.',
    ],
    explanation: '"不远，一会儿你跟我一起走过去就行了" means it is not far and they will walk over together shortly.',
  },
  {
    id: 'rc-c5-4',
    chapterId: 5,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '外面冷，你别下去了，等一会儿我把礼物拿上来。', pinyin: 'Wàimiàn lěng, nǐ bié xiàqù le, děng yíhuìr wǒ bǎ lǐwù ná shànglái.' },
      { speaker: 'B', hanzi: '好，那我在房间里等你。', pinyin: 'Hǎo, nà wǒ zài fángjiān lǐ děng nǐ.' },
    ],
    questionEn: 'What will Speaker A do in a little while?',
    correctOption: 'Bring the gifts upstairs to Speaker B.',
    distractors: [
      'Wait downstairs for Speaker B.',
      'Go buy milk tea with Grandma.',
      'Walk back to the hotel.',
    ],
    explanation: '"等一会儿我把礼物拿上来" means Speaker A will bring the gifts up in a moment.',
  },

  // =========================================================================
  // Chapter 6 — Happy Birthday, Xiaoxue! (小雪，生日快乐！)
  // =========================================================================
  {
    id: 'rc-c6-1',
    chapterId: 6,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '明天就是女儿的生日了。', pinyin: 'Míngtiān jiùshì nǚér de shēngrì le.' },
      { speaker: 'B', hanzi: '你不说，我还真忘了。我们给她准备个什么礼物呢？', pinyin: 'Nǐ bù shuō, wǒ hái zhēn wàng le. Wǒmen gěi tā zhǔnbèi gè shénme lǐwù ne?' },
      { speaker: 'A', hanzi: '她喜欢画画，你觉得画笔怎么样？', pinyin: 'Tā xǐhuan huàhuà, nǐ juéde huàbǐ zěnmeyàng?' },
    ],
    questionEn: 'Why does Speaker A suggest buying paintbrushes / color pens?',
    correctOption: 'Because their daughter likes drawing.',
    distractors: [
      'Because her teacher asked her to bring them.',
      'Because paintbrushes are on sale at the mall.',
      'Because she broke her old schoolbag.',
    ],
    explanation: '"她喜欢画画，你觉得画笔怎么样？" directly connects the gift to her love of drawing.',
  },
  {
    id: 'rc-c6-2',
    chapterId: 6,
    format: 'passage',
    passageHanzi: '今天是小雪的生日。爸爸给她买了一个大大的生日蛋糕，妈妈做了她最爱吃的鱼和肉。小雪高兴地打开了礼物，说今天过得真快乐！',
    passagePinyin: 'Jīntiān shì Xiǎoxuě de shēngrì. Bàba gěi tā mǎi le yí gè dàdà de shēngrì dàngāo, māma zuò le tā zuì ài chī de yú hé ròu. Xiǎoxuě gāoxìng de dǎkāi le lǐwù, shuō jīntiān guò de zhēn kuàilè!',
    questionEn: 'What did Mom prepare for Xiaoxue’s birthday?',
    correctOption: 'Fish and meat, Xiaoxue’s favorite dishes.',
    distractors: [
      'A big birthday cake.',
      'A box of color pens.',
      'Noodles and milk tea.',
    ],
    explanation: 'Dad bought the big cake ("爸爸给她买了一个大大的生日蛋糕"), while Mom cooked fish and meat ("妈妈做了她最爱吃的鱼和肉").',
  },
  {
    id: 'rc-c6-3',
    chapterId: 6,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '这张新床长长的，睡起来怎么样？', pinyin: 'Zhè zhāng xīn chuáng chángcháng de, shuì qǐlái zěnmeyàng?' },
      { speaker: 'B', hanzi: '非常舒服！我昨晚睡得很好。', pinyin: 'Fēicháng shūfu! Wǒ zuówǎn shuì de hěn hǎo.' },
    ],
    questionEn: 'How does Speaker B feel about the new bed?',
    correctOption: 'It is very comfortable and they slept well last night.',
    distractors: [
      'It is too short to sleep comfortably.',
      'It is a bit too hard for their back.',
      'They have not tried sleeping on it yet.',
    ],
    explanation: '"非常舒服！我昨晚睡得很好" means very comfortable and slept well.',
  },
  {
    id: 'rc-c6-4',
    chapterId: 6,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '小雪，生日快乐！快打开看看是什么礼物！', pinyin: 'Xiǎoxuě, shēngrì kuàilè! Kuài dǎkāi kànkan shì shénme lǐwù!' },
      { speaker: 'B', hanzi: '哇，是一盒画笔！谢谢爸爸妈妈！', pinyin: 'Wa, shì yì hé huàbǐ! Xièxie bàba māma!' },
    ],
    questionEn: 'What did Xiaoxue find inside her birthday present?',
    correctOption: 'A box of color pens / paintbrushes.',
    distractors: [
      'A new pair of red pants.',
      'A wristwatch from Beijing.',
      'A storybook about animals.',
    ],
    explanation: 'Xiaoxue exclaims "是一盒画笔" ("It’s a box of color pens/paintbrushes!").',
  },

  // =========================================================================
  // Chapter 7 — He Plays Basketball Very Well (他篮球打得很好)
  // =========================================================================
  {
    id: 'rc-c7-1',
    chapterId: 7,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '安妮，你是什么时候从北京回来的？', pinyin: 'Ānnī, nǐ shì shénme shíhou cóng Běijīng huílái de?' },
      { speaker: 'B', hanzi: '昨天下午。天中，你怎么一下课就往外跑？', pinyin: 'Zuótiān xiàwǔ. Tiānzhōng, nǐ zěnme yí xiàkè jiù wǎng wài pǎo?' },
      { speaker: 'A', hanzi: '我跟同学说好了，一起去打篮球。', pinyin: 'Wǒ gēn tóngxué shuō hǎo le, yìqǐ qù dǎ lánqiú.' },
    ],
    questionEn: 'Why did Tianzhong run outside right after class?',
    correctOption: 'He arranged to play basketball with his classmates.',
    distractors: [
      'He needed to catch a bus to Beijing.',
      'He was late for a swimming class.',
      'He was going to pick up Annie from the airport.',
    ],
    explanation: 'Tianzhong says "我跟同学说好了，一起去打篮球" ("I arranged with classmates to play basketball together").',
  },
  {
    id: 'rc-c7-2',
    chapterId: 7,
    format: 'passage',
    passageHanzi: '天中非常喜欢运动，他篮球打得很好，足球也踢得不错。除了打球，他每周还去游泳两次，他说运动能让人开心。',
    passagePinyin: 'Tiānzhōng fēicháng xǐhuan yùndòng, tā lánqiú dǎ de hěn hǎo, zúqiú yě tī de búcuò. Chúle dǎqiú, tā měi zhōu hái qù yóuyǒng liǎng cì, tā shuō yùndòng néng ràng rén kāixīn.',
    questionEn: 'How often does Tianzhong go swimming?',
    correctOption: 'Twice a week.',
    distractors: [
      'Every single morning.',
      'Once a month.',
      'He only plays basketball and does not swim.',
    ],
    explanation: '"他每周还去游泳两次" means he also goes swimming twice every week.',
  },
  {
    id: 'rc-c7-3',
    chapterId: 7,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '你是什么时候开始学习游泳的？游得真快！', pinyin: 'Nǐ shì shénme shíhou kāishǐ xuéxí yóuyǒng de? Yóu de zhēn kuài!' },
      { speaker: 'B', hanzi: '我从七岁就开始游了，游泳是我最大的爱好。', pinyin: 'Wǒ cóng qī suì jiù kāishǐ yóu le, yóuyǒng shì wǒ zuì dà de àihào.' },
    ],
    questionEn: 'When did Speaker B start learning to swim?',
    correctOption: 'At the age of seven.',
    distractors: [
      'Yesterday afternoon.',
      'When they entered high school.',
      'Last summer in Beijing.',
    ],
    explanation: '"我从七岁就开始游了" explicitly says they started swimming at age seven.',
  },
  {
    id: 'rc-c7-4',
    chapterId: 7,
    format: 'passage',
    passageHanzi: '安妮的爱好是跑步。每天早上六点半，她就从家出发去公园跑步，已经坚持一年多了。',
    passagePinyin: 'Ānnī de àihào shì pǎobù. Měitiān zǎoshang liù diǎn bàn, tā jiù cóng jiā chūfā qù gōngyuán pǎobù, yǐjīng jiānchí yì nián duō le.',
    questionEn: 'What is Annie’s hobby?',
    correctOption: 'Running / jogging.',
    distractors: [
      'Playing soccer.',
      'Playing basketball.',
      'Drawing pictures in the park.',
    ],
    explanation: '"安妮的爱好是跑步" directly states Annie’s hobby is running.',
  },

  // =========================================================================
  // Chapter 8 — Even Though You Forgot, I Remembered (虽然你忘了，但是我记得)
  // =========================================================================
  {
    id: 'rc-c8-1',
    chapterId: 8,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '你看，这两块手表怎么样？', pinyin: 'Nǐ kàn, zhè liǎng kuài shǒubiǎo zěnmeyàng?' },
      { speaker: 'B', hanzi: '我喜欢左边这个。', pinyin: 'Wǒ xǐhuan zuǒbian zhège.' },
      { speaker: 'A', hanzi: '我也觉得左边的比右边的好看。', pinyin: 'Wǒ yě juéde zuǒbian de bǐ yòubian de hǎokàn.' },
    ],
    questionEn: 'Which watch do both speakers prefer?',
    correctOption: 'The watch on the left.',
    distractors: [
      'The watch on the right.',
      'Neither watch looks good to them.',
      'Speaker A prefers the right one and Speaker B prefers the left one.',
    ],
    explanation: 'Speaker B likes the left one ("我喜欢左边这个") and Speaker A agrees ("左边的比右边的好看").',
  },
  {
    id: 'rc-c8-2',
    chapterId: 8,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '我记得你喜欢看爱情片，我们看那个爱情片，怎么样？', pinyin: 'Wǒ jìde nǐ xǐhuan kàn àiqíngpiàn, wǒmen kàn nàge àiqíngpiàn, zěnmeyàng?' },
      { speaker: 'B', hanzi: '好啊，听说那部电影很有意思！', pinyin: 'Hǎo a, tīngshuō nà bù diànyǐng hěn yǒu yìsi!' },
    ],
    questionEn: 'What kind of movie are they planning to watch?',
    correctOption: 'A romantic movie.',
    distractors: [
      'A sports documentary.',
      'A movie about Chinese history.',
      'They decide not to watch a movie.',
    ],
    explanation: '"爱情片" means romantic movie, and Speaker B agrees because it sounds very interesting ("很有意思").',
  },
  {
    id: 'rc-c8-3',
    chapterId: 8,
    format: 'passage',
    passageHanzi: '今天是丈夫和妻子的结婚纪念日。丈夫虽然忘了，但是妻子记得，还提前在一家很有名的饭馆点了丈夫最喜欢的菜。',
    passagePinyin: 'Jīntiān shì zhàngfu hé qīzi de jiéhūn jìniànrì. Zhàngfu suīrán wàng le, dànshì qīzi jìde, hái tíqián zài yì jiā hěn yǒumíng de fànguǎn diǎn le zhàngfu zuì xǐhuan de cài.',
    questionEn: 'What did the wife do for the special day?',
    correctOption: 'She remembered it and ordered her husband’s favorite dishes at a restaurant.',
    distractors: [
      'She forgot the date, just like her husband.',
      'She cooked fish and meat at home.',
      'She bought her husband two wristwatches.',
    ],
    explanation: '"妻子记得，还提前在一家很有名的饭馆点了丈夫最喜欢的菜" states she remembered and ordered his favorite food.',
  },
  {
    id: 'rc-c8-4',
    chapterId: 8,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '那块手表虽然很好看，但是要花两千多块钱。', pinyin: 'Nà kuài shǒubiǎo suīrán hěn hǎokàn, dànshì yào huā liǎng qiān duō kuài qián.' },
      { speaker: 'B', hanzi: '太贵了，我们再看看别的吧。', pinyin: 'Tài guì le, wǒmen zài kànkan biéde ba.' },
    ],
    questionEn: 'Why do they decide to look at other watches?',
    correctOption: 'Because that watch costs over 2,000 yuan, which is too expensive.',
    distractors: [
      'Because they don’t like its color.',
      'Because the store already sold out of it.',
      'Because the watch on the right is broken.',
    ],
    explanation: '"要花两千多块钱" and "太贵了" explain it costs too much.',
  },

  // =========================================================================
  // Chapter 9 — I'm Going to Buy a Cup of Bubble Tea (我去买杯奶茶)
  // =========================================================================
  {
    id: 'rc-c9-1',
    chapterId: 9,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '儿子的裤子坏了，我们给他买条新的吧。旁边那个男孩儿穿的那种裤子就很好看！', pinyin: 'Érzi de kùzi huài le, wǒmen gěi tā mǎi tiáo xīn de ba. Pángbiān nàge nánháir chuān de nà zhǒng kùzi jiù hěn hǎokàn!' },
      { speaker: 'B', hanzi: '儿子的个子没有他那么高，穿上就不会太好看。', pinyin: 'Érzi de gèzi méiyǒu tā nàme gāo, chuān shàng jiù bú huì tài hǎokàn.' },
    ],
    questionEn: 'Why does Speaker B hesitate to buy the same style of pants for their son?',
    correctOption: 'Their son is not as tall as that boy, so they might not look as good on him.',
    distractors: [
      'Their son prefers red pants instead of black ones.',
      'The pants are already worn out and ruined.',
      'Their son already has three pairs of those pants.',
    ],
    explanation: '"儿子的个子没有他那么高，穿上就不会太好看" uses the 没有……那么 comparison to explain why.',
  },
  {
    id: 'rc-c9-2',
    chapterId: 9,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '门口有家奶茶店，你想喝杯奶茶吗？', pinyin: 'Ménkǒu yǒu jiā nǎichádiàn, nǐ xiǎng hē bēi nǎichá ma?' },
      { speaker: 'B', hanzi: '我想喝咖啡，还是去咖啡店吧。', pinyin: 'Wǒ xiǎng hē kāfēi, háishi qù kāfēidiàn ba.' },
      { speaker: 'A', hanzi: '咖啡店离这儿有点儿远。', pinyin: 'Kāfēidiàn lí zhèr yǒudiǎnr yuǎn.' },
    ],
    questionEn: 'What is the problem with going to the coffee shop?',
    correctOption: 'It is a bit far from where they are.',
    distractors: [
      'It is closed this week.',
      'It only sells milk tea.',
      'The coffee there is too expensive.',
    ],
    explanation: 'Speaker A says "咖啡店离这儿有点儿远" ("The coffee shop is a bit far from here").',
  },
  {
    id: 'rc-c9-3',
    chapterId: 9,
    format: 'passage',
    passageHanzi: '这里离我家很近，走路只要十分钟，所以我每天下班都不坐公交车，而是走路回家。',
    passagePinyin: 'Zhèlǐ lí wǒ jiā hěn jìn, zǒulù zhǐ yào shí fēnzhōng, suǒyǐ wǒ měitiān xiàbān dōu bú zuò gōngjiāochē, érshì zǒulù huíjiā.',
    questionEn: 'How does the speaker go home after work every day?',
    correctOption: 'By walking, since it takes only 10 minutes.',
    distractors: [
      'By taking the bus right outside the office.',
      'By taking a taxi because it is raining.',
      'By riding the subway for three stops.',
    ],
    explanation: '"走路只要十分钟，所以我每天下班都不坐公交车，而是走路回家" shows they walk home.',
  },
  {
    id: 'rc-c9-4',
    chapterId: 9,
    format: 'passage',
    passageHanzi: '小王每周都上三次中文课，下课以后还经常在门口的咖啡店复习生词。',
    passagePinyin: 'Xiǎo Wáng měi zhōu dōu shàng sān cì Zhōngwén kè, xiàkè yǐhòu hái jīngcháng zài ménkǒu de kāfēidiàn fùxí shēngcí.',
    questionEn: 'How often does Xiao Wang attend Chinese class?',
    correctOption: 'Three times every week.',
    distractors: [
      'Once every month.',
      'Every single morning.',
      'Only on weekends.',
    ],
    explanation: '"每周都上三次中文课" means three times a week.',
  },

  // =========================================================================
  // Chapter 10 — The Exam Is Coming (就要考试了)
  // =========================================================================
  {
    id: 'rc-c10-1',
    chapterId: 10,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '小明，你们明天开学，书包和笔都准备好了吗？', pinyin: 'Xiǎomíng, nǐmen míngtiān kāixué, shūbāo hé bǐ dōu zhǔnbèi hǎo le ma?' },
      { speaker: 'B', hanzi: '书包在门后面，书在床上，笔在桌子上。', pinyin: 'Shūbāo zài mén hòumiàn, shū zài chuáng shàng, bǐ zài zhuōzi shàng.' },
      { speaker: 'A', hanzi: '这次爸爸帮你，下次你自己准备，好不好？', pinyin: 'Zhè cì bàba bāng nǐ, xià cì nǐ zìjǐ zhǔnbèi, hǎo bu hǎo?' },
    ],
    questionEn: 'Where is Xiaoming’s schoolbag?',
    correctOption: 'Behind the door.',
    distractors: [
      'On top of the bed.',
      'On top of the desk.',
      'Inside the classroom.',
    ],
    explanation: 'Xiaoming says "书包在门后面" ("The schoolbag is behind the door").',
  },
  {
    id: 'rc-c10-2',
    chapterId: 10,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '明天考试，这些词要好好看看，本子上做错的题也要看一看。', pinyin: 'Míngtiān kǎoshì, zhèxiē cí yào hǎohǎo kànkan, běnzi shàng zuò cuò de tí yě yào kàn yí kàn.' },
      { speaker: 'B', hanzi: '妈妈，是您准备考试还是我准备考试？', pinyin: 'Māma, shì nín zhǔnbèi kǎoshì háishi wǒ zhǔnbèi kǎoshì?' },
    ],
    questionEn: 'What does Mom remind her child to review in the notebook?',
    correctOption: 'The questions they got wrong before.',
    distractors: [
      'Only the new words from Chapter 1.',
      'The phone numbers of classmates.',
      'The dates of school holidays.',
    ],
    explanation: '"本子上做错的题也要看一看" means to review the questions done incorrectly in the notebook.',
  },
  {
    id: 'rc-c10-3',
    chapterId: 10,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '今天考试考得怎么样？', pinyin: 'Jīntiān kǎoshì kǎo de zěnmeyàng?' },
      { speaker: 'B', hanzi: '真不错！', pinyin: 'Zhēn búcuò!' },
      { speaker: 'A', hanzi: '饭菜快要做好了，你叫弟弟一起去洗手吧。', pinyin: 'Fàncài kuàiyào zuò hǎo le, nǐ jiào dìdi yìqǐ qù xǐshǒu ba.' },
    ],
    questionEn: 'What is about to happen soon?',
    correctOption: 'The meal is almost ready.',
    distractors: [
      'The exam is about to begin.',
      'The younger brother is leaving for school.',
      'They are going out to a restaurant.',
    ],
    explanation: '"饭菜快要做好了" means the food/meal is almost ready.',
  },
  {
    id: 'rc-c10-4',
    chapterId: 10,
    format: 'passage',
    passageHanzi: '快要考试了，同学们都很紧张，只有小明笑了笑，因为他每天都认真复习生词和错题。',
    passagePinyin: 'Kuàiyào kǎoshì le, tóngxuémen dōu hěn jǐnzhāng, zhǐyǒu Xiǎomíng xiào le xiào, yīnwèi tā měitiān dōu rènzhēn fùxí shēngcí hé cuòtí.',
    questionEn: 'Why did Xiaoming stay relaxed and smile before the exam?',
    correctOption: 'Because he reviewed vocabulary and wrong questions carefully every day.',
    distractors: [
      'Because he already knew the exam was canceled.',
      'Because his father was going to take the exam for him.',
      'Because he forgot there was an exam tomorrow.',
    ],
    explanation: '"因为他每天都认真复习生词和错题" explains his calm confidence.',
  },

  // =========================================================================
  // Chapter 11 — I Like Chinese Food the Most (我最喜欢吃中国菜)
  // =========================================================================
  {
    id: 'rc-c11-1',
    chapterId: 11,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '我头疼，不太舒服，现在不能动，一动就疼。', pinyin: 'Wǒ tóuténg, bú tài shūfu, xiànzài bù néng dòng, yí dòng jiù téng.' },
      { speaker: 'B', hanzi: '你这几天经常头疼，那你在这儿坐着，我去开车，一会儿送你去医院。', pinyin: 'Nǐ zhè jǐ tiān jīngcháng tóuténg, nà nǐ zài zhèr zuòzhe, wǒ qù kāichē, yíhuìr sòng nǐ qù yīyuàn.' },
    ],
    questionEn: 'What is Speaker B going to do?',
    correctOption: 'Get the car and drive Speaker A to the hospital.',
    distractors: [
      'Walk to the pharmacy to buy cold medicine.',
      'Ask Speaker A to drive slowly to the clinic.',
      'Cook Chinese food for Speaker A at home.',
    ],
    explanation: '"我去开车，一会儿送你去医院" states Speaker B will get the car and take Speaker A to the hospital.',
  },
  {
    id: 'rc-c11-2',
    chapterId: 11,
    format: 'passage',
    passageHanzi: '现在路上车很多，外面还下着雪，所以我把车开慢一点儿。到了药店，我进去给妈妈买了一些药。',
    passagePinyin: 'Xiànzài lùshang chē hěn duō, wàimiàn hái xiàzhe xuě, suǒyǐ wǒ bǎ chē kāi màn yìdiǎnr. Dào le yàodiàn, wǒ jìnqù gěi māma mǎi le yìxiē yào.',
    questionEn: 'Why is the narrator driving more slowly?',
    correctOption: 'Because there is heavy traffic and it is snowing outside.',
    distractors: [
      'Because the car is broken.',
      'Because they don’t know the way to the pharmacy.',
      'Because they have a headache.',
    ],
    explanation: '"路上车很多，外面还下着雪，所以我把车开慢一点儿" gives both reasons.',
  },
  {
    id: 'rc-c11-3',
    chapterId: 11,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '医生说我身体没大问题，按时吃药、多休息就好了。', pinyin: 'Yīshēng shuō wǒ shēntǐ méi dà wèntí, ànshí chīyào, duō xiūxi jiù hǎo le.' },
      { speaker: 'B', hanzi: '太好了！你最近工作太累了，一定多注意身体。', pinyin: 'Tài hǎo le! Nǐ zuìjìn gōngzuò tài lèi le, yídìng duō zhùyì shēntǐ.' },
    ],
    questionEn: 'What did the doctor advise Speaker A?',
    correctOption: 'Take medicine on time and get more rest.',
    distractors: [
      'Stay in the hospital for one week.',
      'Run every morning in the snow.',
      'Stop eating Chinese food.',
    ],
    explanation: '"按时吃药、多休息就好了" summarizes the doctor’s advice.',
  },
  {
    id: 'rc-c11-4',
    chapterId: 11,
    format: 'passage',
    passageHanzi: '在中国学习时，我吃过很多不同的菜，其中我最喜欢吃中国菜，尤其是北京烤鸭和鱼。',
    passagePinyin: 'Zài Zhōngguó xuéxí shí, wǒ chī guo hěn duō bùtóng de cài, qízhōng wǒ zuì xǐhuan chī Zhōngguó cài, yóuqí shì Běijīng Kǎoyā hé yú.',
    questionEn: 'What kind of food does the narrator like the most?',
    correctOption: 'Chinese food, especially Peking Duck and fish.',
    distractors: [
      'Western desserts and birthday cake.',
      'Coffee and milk tea.',
      'They do not like eating fish.',
    ],
    explanation: '"我最喜欢吃中国菜，尤其是北京烤鸭和鱼" uses 最 to state their top preference.',
  },

  // =========================================================================
  // Chapter 12 — It's Much Colder Here Than in Beijing (这里比北京冷多了)
  // =========================================================================
  {
    id: 'rc-c12-1',
    chapterId: 12,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '北京这几天虽然是晴天，但是有点儿冷。你那里呢？', pinyin: 'Běijīng zhè jǐ tiān suīrán shì qíngtiān, dànshì yǒudiǎnr lěng. Nǐ nàlǐ ne?' },
      { speaker: 'B', hanzi: '我这里比北京冷多了，外边还正下着雪呢！', pinyin: 'Wǒ zhèlǐ bǐ Běijīng lěng duō le, wàibian hái zhèng xiàzhe xuě ne!' },
    ],
    questionEn: 'How does the weather at Speaker B’s place compare to Beijing?',
    correctOption: 'It is much colder than Beijing and it is currently snowing.',
    distractors: [
      'It is sunny and warmer than Beijing.',
      'It is cloudy with no snow.',
      'It is exactly the same temperature as Beijing.',
    ],
    explanation: '"比北京冷多了，外边还正下着雪呢" clearly contrasts the two places.',
  },
  {
    id: 'rc-c12-2',
    chapterId: 12,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '天气不好，你去外面的时候多穿点儿衣服。', pinyin: 'Tiānqì bù hǎo, nǐ qù wàimiàn de shíhou duō chuān diǎnr yīfu.' },
      { speaker: 'B', hanzi: '好的，我一次多买点儿菜，阴天下雪什么的就少出去吧。', pinyin: 'Hǎo de, wǒ yí cì duō mǎi diǎnr cài, yīntiān xiàxuě shénme de jiù shǎo chūqù ba.' },
    ],
    questionEn: 'Why does Speaker B plan to buy more groceries at once?',
    correctOption: 'So they can go out less on cloudy or snowy days.',
    distractors: [
      'Because guests are coming for a birthday party.',
      'Because the supermarket is closing for New Year.',
      'Because groceries are cheaper in the snow.',
    ],
    explanation: '"一次多买点儿菜，阴天下雪什么的就少出去吧" explains the reason clearly.',
  },
  {
    id: 'rc-c12-3',
    chapterId: 12,
    format: 'passage',
    passageHanzi: '我从小就经常跟爸爸跑步。小时候我觉得有点儿累，但是现在觉得跑步好舒服，还能让人快乐！',
    passagePinyin: 'Wǒ cóngxiǎo jiù jīngcháng gēn bàba pǎobù. Xiǎoshíhou wǒ juéde yǒudiǎnr lèi, dànshì xiànzài juéde pǎobù hǎo shūfu, hái néng ràng rén kuàilè!',
    questionEn: 'How did the narrator’s feelings about running change?',
    correctOption: 'They found it a bit tiring as a child, but now find it very comfortable and joyful.',
    distractors: [
      'They loved running as a child but stopped as an adult.',
      'They only started running this winter.',
      'They prefer taking the subway instead of exercising.',
    ],
    explanation: 'Compares "小时候……有点儿累" (childhood) with "现在觉得……好舒服，还能让人快乐" (now).',
  },
  {
    id: 'rc-c12-4',
    chapterId: 12,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '你家楼下有地铁站吗？', pinyin: 'Nǐ jiā lóuxià yǒu dìtiězhàn ma?' },
      { speaker: 'B', hanzi: '有，出门走三分钟就到地铁站了，上班好方便！', pinyin: 'Yǒu, chūmén zǒu sān fēnzhōng jiù dào dìtiězhàn le, shàngbān hǎo fāngbiàn!' },
    ],
    questionEn: 'How long does it take Speaker B to walk to the subway station?',
    correctOption: 'Three minutes.',
    distractors: [
      'Thirty minutes.',
      'Ten minutes.',
      'There is no subway station nearby.',
    ],
    explanation: '"出门走三分钟就到地铁站了" states it is a three-minute walk.',
  },

  // =========================================================================
  // Chapter 13 — We Love Attending Chinese Class (我们爱上中文课)
  // =========================================================================
  {
    id: 'rc-c13-1',
    chapterId: 13,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '新年就要到了，这一年王老师教我们中文很累，我们送给她什么礼物好？', pinyin: 'Xīnnián jiùyào dào le, zhè yì nián Wáng lǎoshī jiāo wǒmen Zhōngwén hěn lèi, wǒmen sòng gěi tā shénme lǐwù hǎo?' },
      { speaker: 'B', hanzi: '王老师喜欢花，我们去花店看看吧，希望花店还有漂亮的花。', pinyin: 'Wáng lǎoshī xǐhuan huā, wǒmen qù huādiàn kànkan ba, xīwàng huādiàn hái yǒu piàoliang de huā.' },
    ],
    questionEn: 'What gift do the students plan to buy for Teacher Wang?',
    correctOption: 'Pretty flowers from the flower shop.',
    distractors: [
      'A new wristwatch.',
      'A birthday cake and milk tea.',
      'Chinese textbooks and notebooks.',
    ],
    explanation: '"王老师喜欢花，我们去花店看看吧" states they want to get her flowers for the New Year.',
  },
  {
    id: 'rc-c13-2',
    chapterId: 13,
    format: 'passage',
    passageHanzi: '上中文课时，老师让我们在本子上面写生词。老师告诉我们：“洗手间”的“间”字，里面是“日”，不是“口”，大家别写错了！',
    passagePinyin: 'Shàng Zhōngwén kè shí, lǎoshī ràng wǒmen zài běnzi shàngmiàn xiě shēngcí. Lǎoshī gàosu wǒmen: “Xǐshǒujiān” de “jiān” zì, lǐmiàn shì “rì”, bú shì “kǒu”, dàjiā bié xiě cuò le!',
    questionEn: 'What writing mistake does the teacher warn the class to avoid?',
    correctOption: 'Writing 口 instead of 日 inside the character 间.',
    distractors: [
      'Writing 晴 instead of 睛 in 洗手间.',
      'Forgetting to write their full name on the notebook.',
      'Writing with a paintbrush instead of a pen.',
    ],
    explanation: '"‘间’字，里面是‘日’，不是‘口’" directly states the character stroke detail.',
  },
  {
    id: 'rc-c13-3',
    chapterId: 13,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '我们班明天下午有没有课？', pinyin: 'Wǒmen bān míngtiān xiàwǔ yǒu méiyǒu kè?' },
      { speaker: 'B', hanzi: '我不太记得了，你上网查一下，可能没有课。', pinyin: 'Wǒ bú tài jìde le, nǐ shàngwǎng chá yíxià, kěnéng méiyǒu kè.' },
    ],
    questionEn: 'What does Speaker B suggest doing to check the class schedule?',
    correctOption: 'Go online to check, since there might be no class.',
    distractors: [
      'Call Teacher Wang’s sister immediately.',
      'Walk to the classroom right now.',
      'Ask the flower shop owner.',
    ],
    explanation: '"你上网查一下，可能没有课" means look it up online; there may be no class.',
  },
  {
    id: 'rc-c13-4',
    chapterId: 13,
    format: 'passage',
    passageHanzi: '我们班的同学都很爱上中文课。王老师不仅教我们怎么读，还告诉我们每个字有几笔、怎么写才好看。',
    passagePinyin: 'Wǒmen bān de tóngxué dōu hěn ài shàng Zhōngwén kè. Wáng lǎoshī bùjǐn jiāo wǒmen zěnme dú, hái gàosu wǒmen měi gè zì yǒu jǐ bǐ, zěnme xiě cái hǎokàn.',
    questionEn: 'What does Teacher Wang teach besides pronunciation?',
    correctOption: 'How many strokes each character has and how to write it neatly.',
    distractors: [
      'How to cook Beijing Duck and fish.',
      'How to play basketball and soccer.',
      'How to buy plane tickets online.',
    ],
    explanation: '"告诉我们每个字有几笔、怎么写才好看" refers to character stroke count and writing well.',
  },

  // =========================================================================
  // Chapter 14 — It's Boring to Celebrate the Spring Festival Alone (一个人过年多没意思啊)
  // =========================================================================
  {
    id: 'rc-c14-1',
    chapterId: 14,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '王老师，你家楼下站着一个人，穿着黑色的裤子，手里还拿着一个黑色的包。', pinyin: 'Wáng lǎoshī, nǐ jiā lóuxià zhànzhe yí gè rén, chuānzhe hēisè de kùzi, shǒulǐ hái názhe yí gè hēisè de bāo.' },
      { speaker: 'B', hanzi: '哦，那是我朋友，他早早过来陪我过年了！', pinyin: 'Ò, nà shì wǒ péngyou, tā zǎozǎo guòlái péi wǒ guònián le!' },
    ],
    questionEn: 'What is the person standing downstairs holding?',
    correctOption: 'A black bag.',
    distractors: [
      'A bouquet of red flowers.',
      'Two cups of milk tea.',
      'A big birthday cake.',
    ],
    explanation: '"手里还拿着一个黑色的包" explicitly describes holding a black bag.',
  },
  {
    id: 'rc-c14-2',
    chapterId: 14,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '就要过年了，你一个人在这儿多没意思啊，所以我就早早过来了。', pinyin: 'Jiùyào guònián le, nǐ yí gè rén zài zhèr duō méi yìsi a, suǒyǐ wǒ jiù zǎozǎo guòlái le.' },
      { speaker: 'B', hanzi: '谢谢你！有你一起过年，真开心！', pinyin: 'Xièxie nǐ! Yǒu nǐ yìqǐ guònián, zhēn kāixīn!' },
    ],
    questionEn: 'Why did Speaker A come over early?',
    correctOption: 'Because celebrating Spring Festival alone would be boring for Speaker B.',
    distractors: [
      'Because Speaker A wanted to borrow a textbook.',
      'Because Speaker B asked for help moving furniture.',
      'Because the subway was going to close.',
    ],
    explanation: '"你一个人在这儿多没意思啊，所以我就早早过来了" states the reason directly.',
  },
  {
    id: 'rc-c14-3',
    chapterId: 14,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '一飞，你旁边这位是？', pinyin: 'Yīfēi, nǐ pángbiān zhè wèi shì?' },
      { speaker: 'B', hanzi: '这是我的邻居，姓李。他家就在前面那个房子，有时间常来玩。', pinyin: 'Zhè shì wǒ de línjū, xìng Lǐ. Tā jiā jiù zài qiánmiàn nàge fángzi, yǒu shíjiān cháng lái wán.' },
    ],
    questionEn: 'Where does Yifei’s neighbor live?',
    correctOption: 'In the house right in front.',
    distractors: [
      'Behind the subway station.',
      'Next to Peking University.',
      'Inside a hotel downtown.',
    ],
    explanation: '"他家就在前面那个房子" means his home is in that house in front.',
  },
  {
    id: 'rc-c14-4',
    chapterId: 14,
    format: 'passage',
    passageHanzi: '过年时，前面房子里来了很多小孩儿。有个大眼睛的小女孩儿特别喜欢跳舞，跳得非常好，大家都笑了。',
    passagePinyin: 'Guònián shí, qiánmiàn fángzi lǐ lái le hěn duō xiǎoháir. Yǒu gè dà yǎnjing de xiǎo nǚháir tèbié xǐhuan tiàowǔ, tiào de fēicháng hǎo, dàjiā dōu xiào le.',
    questionEn: 'What is the little girl with big eyes especially good at?',
    correctOption: 'Dancing.',
    distractors: [
      'Playing basketball.',
      'Drawing flowers.',
      'Swimming.',
    ],
    explanation: '"特别喜欢跳舞，跳得非常好" says she loves dancing and dances very well.',
  },

  // =========================================================================
  // Chapter 15 — I Want to Go to China Again (我想再去一次中国)
  // =========================================================================
  {
    id: 'rc-c15-1',
    chapterId: 15,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '考完试了，我现在可以出国旅游了！虽然去过一次中国，但是很想再去一次。', pinyin: 'Kǎo wán shì le, wǒ xiànzài kěyǐ chūguó lǚyóu le! Suīrán qù guo yí cì Zhōngguó, dànshì hěn xiǎng zài qù yí cì.' },
      { speaker: 'B', hanzi: '是啊，你看，我还在网上买好颐和园的门票了呢！', pinyin: 'Shì a, nǐ kàn, wǒ hái zài wǎngshang mǎi hǎo Yíhé Yuán de ménpiào le ne!' },
    ],
    questionEn: 'What has Speaker B already bought online?',
    correctOption: 'Entrance tickets to the Summer Palace.',
    distractors: [
      'Movie tickets for tonight.',
      'Bus tickets to Peking University.',
      'A pair of red pants.',
    ],
    explanation: '"在网上买好颐和园的门票了" means they already bought Summer Palace tickets online.',
  },
  {
    id: 'rc-c15-2',
    chapterId: 15,
    format: 'dialogue',
    dialogueLines: [
      { speaker: 'A', hanzi: '我的高中同学就在颐和园上班，可以让他给你好好介绍介绍。', pinyin: 'Wǒ de gāozhōng tóngxué jiù zài Yíhé Yuán shàngbān, kěyǐ ràng tā gěi nǐ hǎohǎo jièshào jièshào.' },
      { speaker: 'B', hanzi: '太好了！出门旅游，多个朋友多条路。', pinyin: 'Tài hǎo le! Chūmén lǚyóu, duō gè péngyou duō tiáo lù.' },
    ],
    questionEn: 'Where does Speaker A’s high school classmate work?',
    correctOption: 'At the Summer Palace.',
    distractors: [
      'At the airport ticket counter.',
      'At a Beijing pharmacy.',
      'At a coffee shop near school.',
    ],
    explanation: '"我的高中同学就在颐和园上班" states the classmate works at the Summer Palace.',
  },
  {
    id: 'rc-c15-3',
    chapterId: 15,
    format: 'passage',
    passageHanzi: '考试就要开始了，老师请大家先在卷子上面写上姓名，写好以后再开始做题。考完试，我们就能放假去旅游了。',
    passagePinyin: 'Kǎoshì jiùyào kāishǐ le, lǎoshī qǐng dàjiā xiān zài juànzi shàngmiàn xiě shàng xìngmíng, xiě hǎo yǐhòu zài kāishǐ zuòtí. Kǎo wán shì, wǒmen jiù néng fàngjià qù lǚyóu le.',
    questionEn: 'What must students do BEFORE answering the exam questions?',
    correctOption: 'Write their full name on the exam paper.',
    distractors: [
      'Hand in their notebooks to the teacher.',
      'Read all the questions aloud.',
      'Buy their flight tickets online.',
    ],
    explanation: '"先在卷子上面写上姓名，写好以后再开始做题" says write your name first, then begin.',
  },
  {
    id: 'rc-c15-4',
    chapterId: 15,
    format: 'passage',
    passageHanzi: '我已经在网上买好了去北京的机票，明天早上八点去机场。从窗户往外看，飞机在天上飞，好像一只大鸟。',
    passagePinyin: 'Wǒ yǐjīng zài wǎngshang mǎi hǎo le qù Běijīng de jīpiào, míngtiān zǎoshang bā diǎn qù jīchǎng. Cóng chuānghu wǎng wài kàn, fēijī zài tiānshàng fēi, hǎoxiàng yì zhī dà niǎo.',
    questionEn: 'What does the narrator compare the airplane to?',
    correctOption: 'A big bird flying in the sky.',
    distractors: [
      'A fast subway train.',
      'A cloud over the Summer Palace.',
      'A school bus on the road.',
    ],
    explanation: '"飞机在天上飞，好像一只大鸟" uses 好像 ("like / as if") to compare the plane to a big bird.',
  },
];
