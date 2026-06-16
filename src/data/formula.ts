import type { Formula } from '@/types';

export const formulaList: Formula[] = [
  {
    id: 'f001',
    name: '沉水古方',
    category: '和香',
    description: '传世古方，以奇楠沉香为主，配伍檀香、龙涎香，香气醇厚悠远，安神助眠。',
    ingredients: [
      { materialId: 'm001', materialName: '奇楠沉香', proportion: 40, unit: 'g' },
      { materialId: 'm002', materialName: '老山檀香', proportion: 25, unit: 'g' },
      { materialId: 'm003', materialName: '龙涎香', proportion: 5, unit: 'g' },
      { materialId: 'm004', materialName: '安息香', proportion: 10, unit: 'g' },
      { materialId: 'm005', materialName: '乳香', proportion: 10, unit: 'g' },
      { materialId: 'm013', materialName: '榆树皮粉', proportion: 10, unit: 'g' }
    ],
    craft: '精选香料，依次研磨成粉，过120目筛。按比例混合后，加蜂蜜调和成团，静置醒香3日。搓制成线香，阴干后窖藏30日以上。',
    effect: '安神定志、舒缓情绪、净化空气、提升专注力',
    origin: '宋代《陈氏香谱》古方改良',
    createTime: '2024-01-15',
    isFavorite: true,
    imageId: 225
  },
  {
    id: 'f002',
    name: '清心柏子',
    category: '和香',
    description: '以侧柏子为主料，配以柏叶、松针，清香宜人，适合日常诵读、静坐使用。',
    ingredients: [
      { materialId: 'm006', materialName: '侧柏子', proportion: 35, unit: 'g' },
      { materialId: 'm007', materialName: '甘松', proportion: 20, unit: 'g' },
      { materialId: 'm008', materialName: '零陵香', proportion: 15, unit: 'g' },
      { materialId: 'm009', materialName: '茅香', proportion: 15, unit: 'g' },
      { materialId: 'm013', materialName: '榆树皮粉', proportion: 15, unit: 'g' }
    ],
    craft: '侧柏子蒸熟晒干，与甘松、零陵香、茅香同研。加入榆树皮粉调和，以糯米糊为粘合剂，制香后阴干窖藏15日。',
    effect: '清心明目、开窍醒神、驱除秽气',
    origin: '明代《香乘》收录',
    createTime: '2024-02-10',
    isFavorite: true,
    imageId: 582
  },
  {
    id: 'f003',
    name: '鹅梨帐中香',
    category: '香丸',
    description: '千古名方，以沉香与鹅梨同蒸，果香与香韵交融，温润甘甜，最宜帐中使用。',
    ingredients: [
      { materialId: 'm010', materialName: '沉香', proportion: 50, unit: 'g' },
      { materialId: 'm011', materialName: '檀香', proportion: 20, unit: 'g' },
      { materialId: 'm012', materialName: '鹅梨', proportion: 2, unit: '个' },
      { materialId: 'm013', materialName: '榆树皮粉', proportion: 15, unit: 'g' },
      { materialId: 'm014', materialName: '白蜜', proportion: 15, unit: 'g' }
    ],
    craft: '沉香、檀香研末。鹅梨去核，将香末填入梨中，蒸三次。取出后与白蜜、榆树皮粉同捣，制丸如绿豆大，瓷罐密封窖藏。',
    effect: '舒缓情绪、营造温馨氛围、助眠安神',
    origin: '南唐李后主宫中秘方',
    createTime: '2024-03-05',
    isFavorite: false,
    imageId: 292
  },
  {
    id: 'f004',
    name: '檀香单方',
    category: '单方',
    description: '精选印度老山檀，纯净单一香韵，端庄典雅，适合宗教祭祀、重要场合使用。',
    ingredients: [
      { materialId: 'm002', materialName: '老山檀香', proportion: 85, unit: 'g' },
      { materialId: 'm013', materialName: '榆树皮粉', proportion: 15, unit: 'g' }
    ],
    craft: '老山檀香木块研成细粉，过150目筛。加入榆树皮粉，以纯水调和，经反复捶打后制香。阴干后窖藏90日以上，香气愈醇。',
    effect: '凝神静气、净化磁场、提升灵性',
    origin: '印度迈索尔传统工艺',
    createTime: '2024-01-20',
    isFavorite: false,
    imageId: 431
  },
  {
    id: 'f005',
    name: '驱疫避瘟香',
    category: '和香',
    description: '依据古方配伍，选用苍术、菖蒲等芳香化浊药材，适合换季时使用，净化环境。',
    ingredients: [
      { materialId: 'm015', materialName: '苍术', proportion: 25, unit: 'g' },
      { materialId: 'm016', materialName: '石菖蒲', proportion: 20, unit: 'g' },
      { materialId: 'm017', materialName: '艾叶', proportion: 20, unit: 'g' },
      { materialId: 'm018', materialName: '佩兰', proportion: 15, unit: 'g' },
      { materialId: 'm019', materialName: '薄荷', proportion: 10, unit: 'g' },
      { materialId: 'm013', materialName: '榆树皮粉', proportion: 10, unit: 'g' }
    ],
    craft: '所有药材分别炮制后研末，混合均匀。以红枣泥调和，制成盘香或线香。阴干后即可使用，无需长期窖藏。',
    effect: '芳香化浊、驱除秽气、净化空气、预防时疫',
    origin: '清代《本草纲目》防疫方',
    createTime: '2024-04-01',
    isFavorite: true,
    imageId: 570
  },
  {
    id: 'f006',
    name: '红袖添香',
    category: '香牌',
    description: '专为女士设计的香牌配方，花香与香韵融合，可佩戴于身，持久留香。',
    ingredients: [
      { materialId: 'm020', materialName: '玫瑰花', proportion: 20, unit: 'g' },
      { materialId: 'm021', materialName: '桂花', proportion: 15, unit: 'g' },
      { materialId: 'm022', materialName: '茉莉', proportion: 15, unit: 'g' },
      { materialId: 'm002', materialName: '老山檀香', proportion: 25, unit: 'g' },
      { materialId: 'm023', materialName: '丁香', proportion: 10, unit: 'g' },
      { materialId: 'm013', materialName: '榆树皮粉', proportion: 15, unit: 'g' }
    ],
    craft: '鲜花阴干后与香料同研，加榆树皮粉和蜂蜜调和。入模压制成牌，脱模后打磨光滑，阴干窖藏30日。',
    effect: '香体养颜、舒缓心情、增添魅力',
    origin: '清代宫廷佩香方',
    createTime: '2024-03-18',
    isFavorite: false,
    imageId: 103
  },
  {
    id: 'f007',
    name: '书房清供',
    category: '香粉',
    description: '专为书斋设计，选用芸香、檀香，兼具驱虫护书与添香之效，文人雅士必备。',
    ingredients: [
      { materialId: 'm024', materialName: '芸香', proportion: 30, unit: 'g' },
      { materialId: 'm002', materialName: '老山檀香', proportion: 25, unit: 'g' },
      { materialId: 'm025', materialName: '樟脑', proportion: 10, unit: 'g' },
      { materialId: 'm008', materialName: '零陵香', proportion: 20, unit: 'g' },
      { materialId: 'm026', materialName: '麝香', proportion: 1, unit: 'g' }
    ],
    craft: '所有香料分别研成极细粉末，按比例混合均匀，过180目筛。瓷瓶密封贮存，随用随取。',
    effect: '驱虫护书、提神醒脑、增添书斋雅趣',
    origin: '宋代文人书房传统',
    createTime: '2024-02-28',
    isFavorite: false,
    imageId: 598
  },
  {
    id: 'f008',
    name: '禅悦香',
    category: '和香',
    description: '为禅修静坐特制，香气沉静内敛，不冲不淡，助人入静，提升禅定境界。',
    ingredients: [
      { materialId: 'm010', materialName: '沉香', proportion: 35, unit: 'g' },
      { materialId: 'm002', materialName: '老山檀香', proportion: 25, unit: 'g' },
      { materialId: 'm027', materialName: '降真香', proportion: 20, unit: 'g' },
      { materialId: 'm004', materialName: '安息香', proportion: 10, unit: 'g' },
      { materialId: 'm013', materialName: '榆树皮粉', proportion: 10, unit: 'g' }
    ],
    craft: '香料依古法炮制，沉香、檀香分别隔水蒸制以去火性。研末混合后，以泉水调和，制香后窖藏百日，火气全消。',
    effect: '助禅入定、清净身心、开启智慧',
    origin: '古禅寺传承香方',
    createTime: '2024-01-25',
    isFavorite: true,
    imageId: 312
  },
  {
    id: 'f009',
    name: '端午艾香',
    category: '和香',
    description: '端午时令香方，以陈艾为主，配以苍术、白芷，端午焚烧，驱邪避瘟。',
    ingredients: [
      { materialId: 'm017', materialName: '陈艾', proportion: 40, unit: 'g' },
      { materialId: 'm015', materialName: '苍术', proportion: 20, unit: 'g' },
      { materialId: 'm028', materialName: '白芷', proportion: 15, unit: 'g' },
      { materialId: 'm016', materialName: '石菖蒲', proportion: 15, unit: 'g' },
      { materialId: 'm013', materialName: '榆树皮粉', proportion: 10, unit: 'g' }
    ],
    craft: '端午时节采集的艾叶陈化三年，与诸药同研。以糯米糊和之，制成艾条或线香。阴干后即可使用。',
    effect: '驱邪避瘟、消毒杀菌、祛风除湿',
    origin: '中国传统端午习俗',
    createTime: '2024-05-05',
    isFavorite: false,
    imageId: 625
  },
  {
    id: 'f010',
    name: '二苏旧局',
    category: '香丸',
    description: '苏轼、苏辙兄弟钟爱的香方，以沉香、檀香为主，辅以乳香、琥珀，文人雅趣。',
    ingredients: [
      { materialId: 'm010', materialName: '沉香', proportion: 30, unit: 'g' },
      { materialId: 'm002', materialName: '檀香', proportion: 30, unit: 'g' },
      { materialId: 'm005', materialName: '乳香', proportion: 15, unit: 'g' },
      { materialId: 'm029', materialName: '琥珀', proportion: 5, unit: 'g' },
      { materialId: 'm004', materialName: '安息香', proportion: 10, unit: 'g' },
      { materialId: 'm014', materialName: '白蜜', proportion: 10, unit: 'g' }
    ],
    craft: '诸香研末，以白蜜和枣泥为丸，如芡实大。每用一丸，置于银隔火上熏烧，香气清越。',
    effect: '清雅脱俗、提神醒脑、激发文思',
    origin: '宋代苏轼兄弟传方',
    createTime: '2024-03-10',
    isFavorite: false,
    imageId: 835
  }
];

export const formulaCategories = ['全部', '和香', '单方', '香丸', '香牌', '香粉'];

export const getFormulaById = (id: string): Formula | undefined => {
  return formulaList.find(f => f.id === id);
};
