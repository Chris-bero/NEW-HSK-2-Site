import { NumberedVocabEntry } from '../utils/exportVocabWord';

export type VocabCategoryId =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 13
  | 14
  | 15;

export interface VocabCategoryDefinition {
  id: VocabCategoryId;
  anchorId: string;
  titleAr: string;
  titleEn: string;
}

export interface CategorizedVocabGroup {
  category: VocabCategoryDefinition;
  entries: NumberedVocabEntry[];
}

export const VOCAB_CATEGORIES: VocabCategoryDefinition[] = [
  {
    id: 1,
    anchorId: 'vocab-cat-1',
    titleAr: 'Greetings & Polite Expressions',
    titleEn: 'Greetings & Polite Expressions',
  },
  {
    id: 2,
    anchorId: 'vocab-cat-2',
    titleAr: 'Pronouns & Demonstratives',
    titleEn: 'Pronouns & Demonstratives',
  },
  {
    id: 3,
    anchorId: 'vocab-cat-3',
    titleAr: 'People, Family & Occupations',
    titleEn: 'People, Family & Occupations',
  },
  {
    id: 4,
    anchorId: 'vocab-cat-4',
    titleAr: 'Time & Date',
    titleEn: 'Time & Date',
  },
  {
    id: 5,
    anchorId: 'vocab-cat-5',
    titleAr: 'Places, Locations & Countries',
    titleEn: 'Places, Locations & Countries',
  },
  {
    id: 6,
    anchorId: 'vocab-cat-6',
    titleAr: 'Directions & Positions',
    titleEn: 'Directions & Positions',
  },
  {
    id: 7,
    anchorId: 'vocab-cat-7',
    titleAr: 'Common Verbs & Actions',
    titleEn: 'Common Verbs & Actions',
  },
  {
    id: 8,
    anchorId: 'vocab-cat-8',
    titleAr: 'Common Adjectives',
    titleEn: 'Common Adjectives',
  },
  {
    id: 9,
    anchorId: 'vocab-cat-9',
    titleAr: 'Adverbs, Prepositions & Conjunctions',
    titleEn: 'Adverbs, Prepositions & Conjunctions',
  },
  {
    id: 10,
    anchorId: 'vocab-cat-10',
    titleAr: 'Question Words & Interrogatives',
    titleEn: 'Question Words & Interrogatives',
  },
  {
    id: 11,
    anchorId: 'vocab-cat-11',
    titleAr: 'Measure Words & Quantifiers',
    titleEn: 'Measure Words & Quantifiers',
  },
  {
    id: 12,
    anchorId: 'vocab-cat-12',
    titleAr: 'Food & Drink',
    titleEn: 'Food & Drink',
  },
  {
    id: 13,
    anchorId: 'vocab-cat-13',
    titleAr: 'Objects & Common Nouns',
    titleEn: 'Objects & Common Nouns',
  },
  {
    id: 14,
    anchorId: 'vocab-cat-14',
    titleAr: 'Weather & Nature',
    titleEn: 'Weather & Nature',
  },
  {
    id: 15,
    anchorId: 'vocab-cat-15',
    titleAr: 'Numbers & Grammar Particles',
    titleEn: 'Numbers & Grammar Particles',
  },
];

/**
 * Curated thematic mapping for all 214 HSK 2 3.0 vocabulary entries in src/data/chaptersData.ts,
 * distinguishing polysemous entries by context (e.g., 还是, 过, 花, 笔, 站).
 */
const VOCAB_ID_TO_CATEGORY: Record<string, VocabCategoryId> = {
  // ===== Chapter 1 =====
  'c1-v1': 9, // 就
  'c1-v2': 9, // 给
  'c1-v3': 7, // 让
  'c1-v4': 7, // 接
  'c1-v5': 11, // 次
  'c1-v6': 7, // 旅游
  'c1-v7': 7, // 帮忙
  'c1-v8': 1, // 不好意思
  'c1-v9': 9, // 已经
  'c1-v10': 9, // 那
  'c1-v11': 7, // 介绍
  'c1-v12': 4, // 有时
  'c1-v13': 7, // 懂
  'c1-v14': 13, // 意思
  'c1-v15': 12, // 北京烤鸭

  // ===== Chapter 2 =====
  'c2-v1': 13, // 公交车
  'c2-v2': 9, // 但
  'c2-v3': 5, // 车站
  'c2-v4': 8, // 远
  'c2-v5': 7, // 打车
  'c2-v6': 9, // 还是 (adv. had better / instead)
  'c2-v7': 5, // 北京大学
  'c2-v8': 15, // 啊
  'c2-v9': 15, // 万
  'c2-v10': 11, // 名
  'c2-v11': 13, // 网上
  'c2-v12': 5, // 外国
  'c2-v13': 11, // 间
  'c2-v14': 5, // 教室
  'c2-v15': 13, // 票
  'c2-v16': 9, // 别
  'c2-v17': 7, // 过来

  // ===== Chapter 3 =====
  'c3-v1': 7, // 回来
  'c3-v2': 2, // 这么
  'c3-v3': 7, // 完
  'c3-v4': 9, // 一起
  'c3-v5': 7, // 出去
  'c3-v6': 7, // 洗
  'c3-v7': 2, // 自己
  'c3-v8': 7, // 拿
  'c3-v9': 13, // 手
  'c3-v10': 10, // 为什么
  'c3-v11': 8, // 不错
  'c3-v12': 7, // 送
  'c3-v13': 7, // 回去
  'c3-v14': 2, // 每
  'c3-v15': 8, // 累

  // ===== Chapter 4 =====
  'c4-v1': 15, // 过 (aspect particle)
  'c4-v2': 5, // 商场
  'c4-v3': 7, // 进去
  'c4-v4': 11, // 条
  'c4-v5': 13, // 裤子
  'c4-v6': 13, // 白色
  'c4-v7': 9, // 因为
  'c4-v8': 7, // 试
  'c4-v9': 13, // 红色
  'c4-v10': 9, // 所以
  'c4-v11': 13, // 书包
  'c4-v12': 7, // 过去
  'c4-v13': 13, // 绿色
  'c4-v14': 13, // 黑色
  'c4-v15': 9, // 更
  'c4-v16': 13, // 颜色

  // ===== Chapter 5 =====
  'c5-v1': 8, // 快
  'c5-v2': 7, // 下来
  'c5-v3': 7, // 上来
  'c5-v4': 7, // 上去
  'c5-v5': 6, // 下面
  'c5-v6': 6, // 面
  'c5-v7': 7, // 等
  'c5-v8': 4, // 一会儿
  'c5-v9': 7, // 下去
  'c5-v10': 7, // 进来
  'c5-v11': 3, // 爷爷
  'c5-v12': 3, // 奶奶
  'c5-v13': 13, // 礼物
  'c5-v14': 7, // 准备
  'c5-v15': 12, // 奶茶
  'c5-v16': 9, // 跟
  'c5-v17': 7, // 走
  'c5-v18': 5, // 酒店

  // ===== Chapter 6 =====
  'c6-v1': 4, // 生日
  'c6-v2': 7, // 忘
  'c6-v3': 7, // 画
  'c6-v4': 13, // 画笔
  'c6-v5': 12, // 蛋糕
  'c6-v6': 1, // 快乐
  'c6-v7': 7, // 打开
  'c6-v8': 8, // 长
  'c6-v9': 12, // 鱼
  'c6-v10': 12, // 肉
  'c6-v11': 7, // 过 (v. celebrate / spend time)
  'c6-v12': 15, // 地
  'c6-v13': 13, // 床
  'c6-v14': 8, // 舒服

  // ===== Chapter 7 =====
  'c7-v1': 9, // 从
  'c7-v2': 9, // 往
  'c7-v3': 7, // 跑
  'c7-v4': 7, // 打
  'c7-v5': 13, // 篮球
  'c7-v6': 7, // 运动
  'c7-v7': 7, // 踢
  'c7-v8': 13, // 足球
  'c7-v9': 13, // 球
  'c7-v10': 15, // 得
  'c7-v11': 7, // 跑步
  'c7-v12': 7, // 游泳
  'c7-v13': 7, // 游
  'c7-v14': 7, // 爱好
  'c7-v15': 7, // 开始

  // ===== Chapter 8 =====
  'c8-v1': 13, // 手表
  'c8-v2': 6, // 左边
  'c8-v3': 6, // 左
  'c8-v4': 9, // 比
  'c8-v5': 6, // 右边
  'c8-v6': 6, // 右
  'c8-v7': 7, // 记得
  'c8-v8': 13, // 爱情片
  'c8-v9': 8, // 有意思
  'c8-v10': 7, // 点
  'c8-v11': 9, // 虽然
  'c8-v12': 9, // 但是
  'c8-v13': 7, // 花 (v. spend)
  'c8-v14': 3, // 妻子
  'c8-v15': 3, // 丈夫
  'c8-v16': 5, // 饭馆

  // ===== Chapter 9 =====
  'c9-v1': 8, // 坏
  'c9-v2': 6, // 旁边
  'c9-v3': 3, // 男孩儿
  'c9-v4': 2, // 这样
  'c9-v5': 13, // 个子
  'c9-v6': 2, // 那么
  'c9-v7': 8, // 高
  'c9-v8': 5, // 门口
  'c9-v9': 12, // 咖啡
  'c9-v10': 9, // 离
  'c9-v11': 8, // 近
  'c9-v12': 7, // 走路
  'c9-v13': 4, // 周

  // ===== Chapter 10 =====
  'c10-v1': 7, // 开学
  'c10-v2': 13, // 门
  'c10-v3': 6, // 后面
  'c10-v4': 13, // 笔 (n. pen; pencil)
  'c10-v5': 7, // 帮
  'c10-v6': 7, // 考试
  'c10-v7': 13, // 词
  'c10-v8': 13, // 本子
  'c10-v9': 8, // 错
  'c10-v10': 13, // 题
  'c10-v11': 9, // 还是 (conj. or)
  'c10-v12': 7, // 考
  'c10-v13': 9, // 快要
  'c10-v14': 7, // 笑

  // ===== Chapter 11 =====
  'c11-v1': 13, // 头
  'c11-v2': 8, // 疼
  'c11-v3': 9, // 经常
  'c11-v4': 7, // 动
  'c11-v5': 15, // 着
  'c11-v6': 5, // 路上
  'c11-v7': 8, // 慢
  'c11-v8': 7, // 进
  'c11-v9': 13, // 药
  'c11-v10': 13, // 身体
  'c11-v11': 4, // 时
  'c11-v12': 9, // 最
  'c11-v13': 5, // 药店

  // ===== Chapter 12 =====
  'c12-v1': 13, // 事情
  'c12-v2': 14, // 晴
  'c12-v3': 9, // 正
  'c12-v4': 6, // 外面
  'c12-v5': 14, // 阴
  'c12-v6': 4, // 从小
  'c12-v7': 5, // 地铁
  'c12-v8': 5, // 楼
  'c12-v9': 5, // 站 (n. stop; station)
  'c12-v10': 4, // 小时候
  'c12-v11': 9, // 好 (adv. very; quite)

  // ===== Chapter 13 =====
  'c13-v1': 4, // 新年
  'c13-v2': 7, // 教
  'c13-v3': 14, // 花 (n. flower)
  'c13-v4': 7, // 希望
  'c13-v5': 6, // 上面
  'c13-v6': 5, // 洗手间
  'c13-v7': 6, // 里面
  'c13-v8': 11, // 笔 (m. stroke)
  'c13-v9': 9, // 可能
  'c13-v10': 7, // 上网
  'c13-v11': 2, // 那样
  'c13-v12': 7, // 告诉
  'c13-v13': 13, // 班

  // ===== Chapter 14 =====
  'c14-v1': 7, // 站 (v. stand)
  'c14-v2': 13, // 包
  'c14-v3': 7, // 过年
  'c14-v4': 8, // 没意思
  'c14-v5': 11, // 位
  'c14-v6': 6, // 前面
  'c14-v7': 5, // 房子
  'c14-v8': 3, // 小孩儿
  'c14-v9': 3, // 女孩儿
  'c14-v10': 7, // 姓
  'c14-v11': 13, // 眼睛
  'c14-v12': 7, // 跳舞

  // ===== Chapter 15 =====
  'c15-v1': 3, // 姓名
  'c15-v2': 7, // 出国
  'c15-v3': 13, // 门票
  'c15-v4': 5, // 高中
  'c15-v5': 7, // 出门
  'c15-v6': 6, // 路
  'c15-v7': 5, // 颐和园
  'c15-v8': 5, // 机场
  'c15-v9': 13, // 机票
  'c15-v10': 7, // 飞
  'c15-v11': 7, // 好像
  'c15-v12': 14, // 鸟
};

export function getVocabCategoryId(entry: Pick<NumberedVocabEntry, 'id' | 'hanzi'>): VocabCategoryId {
  const exact = VOCAB_ID_TO_CATEGORY[entry.id];
  if (exact) return exact;

  // Fallback classifier for any future vocabulary additions
  if (/^[零一二两三四五六七八九十百千万第的了]+$/.test(entry.hanzi)) {
    return 15;
  }
  return 13;
}

export function groupVocabularyByCategory(
  entries: NumberedVocabEntry[]
): CategorizedVocabGroup[] {
  const buckets = new Map<VocabCategoryId, NumberedVocabEntry[]>();
  for (const cat of VOCAB_CATEGORIES) {
    buckets.set(cat.id, []);
  }

  for (const entry of entries) {
    const catId = getVocabCategoryId(entry);
    buckets.get(catId)?.push(entry);
  }

  return VOCAB_CATEGORIES.map((category) => ({
    category,
    entries: buckets.get(category.id) ?? [],
  }));
}
