import type { Material } from '@/types';

export const materialList: Material[] = [
  {
    id: 'm001',
    name: '奇楠沉香',
    category: '香料',
    stock: 150,
    unit: 'g',
    minStock: 100,
    origin: '越南芽庄',
    supplier: '越南香材贸易公司',
    description: '奇楠为沉香中之极品，油脂丰润，香气层次丰富，留香持久，价值连城。',
    quality: '一级',
    purchaseDate: '2024-03-10',
    price: 2680,
    imageId: 431,
    traceability: [
      { id: 't001', date: '2024-02-15', location: '越南芽庄林区', description: '采集百年沉香树', operator: '阮文雄' },
      { id: 't002', date: '2024-02-20', location: '越南芽庄加工厂', description: '初步清理分级', operator: '陈香来' },
      { id: 't003', date: '2024-03-05', location: '凭祥口岸', description: '海关检验入境', operator: '李关员' },
      { id: 't004', date: '2024-03-10', location: '妙香坊仓库', description: '入库验收', operator: '王掌柜' }
    ]
  },
  {
    id: 'm002',
    name: '老山檀香',
    category: '香料',
    stock: 85,
    unit: 'g',
    minStock: 200,
    origin: '印度迈索尔',
    supplier: '印度檀香专营',
    description: '印度迈索尔产区30年以上树龄檀香，香气醇厚甘甜，奶香浓郁，为檀香中之极品。',
    quality: '一级',
    purchaseDate: '2024-02-28',
    price: 880,
    imageId: 326,
    traceability: [
      { id: 't005', date: '2024-01-10', location: '印度迈索尔林场', description: '檀香木采伐', operator: 'Rajesh' },
      { id: 't006', date: '2024-02-01', location: '印度加工厂', description: '切片晾晒', operator: 'Kumar' },
      { id: 't007', date: '2024-02-20', location: '上海港', description: '进口清关', operator: '张代理' },
      { id: 't008', date: '2024-02-28', location: '妙香坊仓库', description: '入库验收', operator: '王掌柜' }
    ]
  },
  {
    id: 'm003',
    name: '龙涎香',
    category: '香料',
    stock: 25,
    unit: 'g',
    minStock: 50,
    origin: '印度洋',
    supplier: '珍稀香料行',
    description: '抹香鲸分泌物，经海水浸泡多年而成。香气清灵幽雅，留香持久，为定香极品。',
    quality: '特级',
    purchaseDate: '2024-01-15',
    price: 15000,
    imageId: 292,
    traceability: [
      { id: 't009', date: '2023-11-20', location: '马尔代夫海域', description: '渔民捞获', operator: 'Ahmed' },
      { id: 't010', date: '2023-12-05', location: '科伦坡香料市场', description: '交易收购', operator: '李先生' },
      { id: 't011', date: '2024-01-10', location: '香港海关', description: '检验入境', operator: '陈督察' },
      { id: 't012', date: '2024-01-15', location: '妙香坊仓库', description: '入库验收', operator: '王掌柜' }
    ]
  },
  {
    id: 'm004',
    name: '安息香',
    category: '香料',
    stock: 500,
    unit: 'g',
    minStock: 300,
    origin: '印尼苏门答腊',
    supplier: '东南亚药材行',
    description: '安息香科植物树脂，香气清苦，开窍辟秽，为和香常用材料。',
    quality: '二级',
    purchaseDate: '2024-03-20',
    price: 128,
    imageId: 580,
    traceability: [
      { id: 't013', date: '2024-02-25', location: '苏门答腊林区', description: '采集树脂', operator: 'Budi' },
      { id: 't014', date: '2024-03-10', location: '雅加达加工厂', description: '提炼精制', operator: 'Andi' },
      { id: 't015', date: '2024-03-18', location: '广州港', description: '进口清关', operator: '王代理' },
      { id: 't016', date: '2024-03-20', location: '妙香坊仓库', description: '入库验收', operator: '王掌柜' }
    ]
  },
  {
    id: 'm005',
    name: '乳香',
    category: '香料',
    stock: 450,
    unit: 'g',
    minStock: 300,
    origin: '索马里',
    supplier: '非洲香料贸易',
    description: '橄榄科植物乳香树脂，香气清淡带柠檬香，行气活血，为传统香药两用材料。',
    quality: '一级',
    purchaseDate: '2024-02-10',
    price: 96,
    imageId: 1080,
    traceability: [
      { id: 't017', date: '2024-01-05', location: '索马里摩加迪沙', description: '采集乳香脂', operator: 'Mohamed' },
      { id: 't018', date: '2024-01-20', location: '迪拜香料市场', description: '分级交易', operator: 'Ahmed' },
      { id: 't019', date: '2024-02-05', location: '深圳海关', description: '检验入境', operator: '李督察' },
      { id: 't020', date: '2024-02-10', location: '妙香坊仓库', description: '入库验收', operator: '王掌柜' }
    ]
  },
  {
    id: 'm006',
    name: '侧柏子',
    category: '香料',
    stock: 1200,
    unit: 'g',
    minStock: 500,
    origin: '山东泰山',
    supplier: '泰山药材种植合作社',
    description: '泰山野生侧柏种子，蒸熟晒干后使用，香气清冽，清心明目。',
    quality: '一级',
    purchaseDate: '2024-03-01',
    price: 45,
    imageId: 570,
    traceability: [
      { id: 't021', date: '2023-11-15', location: '山东泰山', description: '采集侧柏子', operator: '张老农' },
      { id: 't022', date: '2023-11-20', location: '泰山药材加工厂', description: '晾晒筛选', operator: '李师傅' },
      { id: 't023', date: '2024-03-01', location: '妙香坊仓库', description: '入库验收', operator: '王掌柜' }
    ]
  },
  {
    id: 'm007',
    name: '甘松',
    category: '香料',
    stock: 800,
    unit: 'g',
    minStock: 400,
    origin: '四川甘孜',
    supplier: '川西药材行',
    description: '败酱科植物甘松根茎，香气浓郁，温中行气，为和香常用材料。',
    quality: '一级',
    purchaseDate: '2024-02-20',
    price: 58,
    imageId: 625,
    traceability: [
      { id: 't024', date: '2023-10-20', location: '四川甘孜', description: '采挖甘松', operator: '扎西' },
      { id: 't025', date: '2023-10-28', location: '康定药材市场', description: '收购加工', operator: '杨老板' },
      { id: 't026', date: '2024-02-20', location: '妙香坊仓库', description: '入库验收', operator: '王掌柜' }
    ]
  },
  {
    id: 'm008',
    name: '零陵香',
    category: '香料',
    stock: 600,
    unit: 'g',
    minStock: 300,
    origin: '广西桂林',
    supplier: '桂林香材种植基地',
    description: '报春花科植物灵香草，香气清雅，驱虫护书，古代藏书楼必备。',
    quality: '一级',
    purchaseDate: '2024-03-15',
    price: 48,
    imageId: 582,
    traceability: [
      { id: 't027', date: '2023-09-10', location: '广西桂林', description: '采收零陵香', operator: '黄大姐' },
      { id: 't028', date: '2023-09-15', location: '桂林加工厂', description: '阴干扎捆', operator: '韦师傅' },
      { id: 't029', date: '2024-03-15', location: '妙香坊仓库', description: '入库验收', operator: '王掌柜' }
    ]
  },
  {
    id: 'm009',
    name: '茅香',
    category: '香料',
    stock: 700,
    unit: 'g',
    minStock: 350,
    origin: '内蒙古呼伦贝尔',
    supplier: '草原药材合作社',
    description: '禾本科植物茅香，根茎香气怡人，古代常用于祭天祀神。',
    quality: '一级',
    purchaseDate: '2024-01-20',
    price: 38,
    imageId: 401,
    traceability: [
      { id: 't030', date: '2023-08-25', location: '呼伦贝尔草原', description: '采挖茅香根茎', operator: '巴特尔' },
      { id: 't031', date: '2023-09-01', location: '海拉尔药材市场', description: '收购清洗', operator: '乌日娜' },
      { id: 't032', date: '2024-01-20', location: '妙香坊仓库', description: '入库验收', operator: '王掌柜' }
    ]
  },
  {
    id: 'm010',
    name: '沉香',
    category: '香料',
    stock: 350,
    unit: 'g',
    minStock: 200,
    origin: '海南尖峰岭',
    supplier: '海南沉香种植基地',
    description: '海南国产沉香，又名崖香，香气清雅通彻，为中国沉香代表。',
    quality: '一级',
    purchaseDate: '2024-03-05',
    price: 1280,
    imageId: 312,
    traceability: [
      { id: 't033', date: '2024-02-10', location: '海南尖峰岭', description: '采集沉香', operator: '李沉香' },
      { id: 't034', date: '2024-02-18', location: '海口加工厂', description: '分级处理', operator: '王师傅' },
      { id: 't035', date: '2024-03-05', location: '妙香坊仓库', description: '入库验收', operator: '王掌柜' }
    ]
  },
  {
    id: 'm011',
    name: '檀香',
    category: '香料',
    stock: 500,
    unit: 'g',
    minStock: 300,
    origin: '澳大利亚',
    supplier: '澳洲檀香贸易',
    description: '澳洲新山檀，香气较印度老山檀清新，性价比高，适合日常使用。',
    quality: '二级',
    purchaseDate: '2024-02-15',
    price: 320,
    imageId: 431,
    traceability: [
      { id: 't036', date: '2024-01-08', location: '西澳大利亚', description: '采伐檀香树', operator: 'John' },
      { id: 't037', date: '2024-01-20', location: '珀斯加工厂', description: '切片加工', operator: 'Mike' },
      { id: 't038', date: '2024-02-10', location: '宁波港', description: '进口清关', operator: '周代理' },
      { id: 't039', date: '2024-02-15', location: '妙香坊仓库', description: '入库验收', operator: '王掌柜' }
    ]
  },
  {
    id: 'm013',
    name: '榆树皮粉',
    category: '粘合剂',
    stock: 2500,
    unit: 'g',
    minStock: 1000,
    origin: '东北长白山',
    supplier: '东北粘粉加工厂',
    description: '精选长白山百年榆树内皮，经传统工艺研磨而成，粘性好，无异味，为制香最佳粘合剂。',
    quality: '一级',
    purchaseDate: '2024-03-25',
    price: 25,
    imageId: 225,
    traceability: [
      { id: 't040', date: '2024-02-20', location: '长白山', description: '采集榆树皮', operator: '老孙头' },
      { id: 't041', date: '2024-03-01', location: '吉林加工厂', description: '研磨成粉', operator: '赵师傅' },
      { id: 't042', date: '2024-03-25', location: '妙香坊仓库', description: '入库验收', operator: '王掌柜' }
    ]
  },
  {
    id: 'm014',
    name: '白蜜',
    category: '辅料',
    stock: 1500,
    unit: 'g',
    minStock: 500,
    origin: '云南香格里拉',
    supplier: '高原蜂业',
    description: '高原野生蜂蜜，纯净无添加，甜度适中，为制香丸、香牌的优质调和剂。',
    quality: '一级',
    purchaseDate: '2024-04-01',
    price: 88,
    imageId: 292,
    traceability: [
      { id: 't043', date: '2024-03-15', location: '香格里拉', description: '采集蜂蜜', operator: '卓玛' },
      { id: 't044', date: '2024-03-20', location: '丽江加工厂', description: '过滤灌装', operator: '和师傅' },
      { id: 't045', date: '2024-04-01', location: '妙香坊仓库', description: '入库验收', operator: '王掌柜' }
    ]
  },
  {
    id: 'm015',
    name: '苍术',
    category: '香料',
    stock: 1800,
    unit: 'g',
    minStock: 800,
    origin: '湖北黄冈',
    supplier: '大别山药材基地',
    description: '菊科植物茅苍术根茎，香气浓烈，燥湿健脾，祛风散寒，为传统防疫香主要原料。',
    quality: '一级',
    purchaseDate: '2024-03-10',
    price: 42,
    imageId: 570,
    traceability: [
      { id: 't046', date: '2023-11-10', location: '大别山', description: '采挖苍术', operator: '刘大哥' },
      { id: 't047', date: '2023-11-18', location: '黄冈药材市场', description: '收购晾晒', operator: '陈老板' },
      { id: 't048', date: '2024-03-10', location: '妙香坊仓库', description: '入库验收', operator: '王掌柜' }
    ]
  },
  {
    id: 'm016',
    name: '石菖蒲',
    category: '香料',
    stock: 1200,
    unit: 'g',
    minStock: 600,
    origin: '浙江天目山',
    supplier: '江南药材行',
    description: '天南星科植物石菖蒲根茎，香气清越，开窍豁痰，醒神益智。',
    quality: '一级',
    purchaseDate: '2024-02-25',
    price: 36,
    imageId: 625,
    traceability: [
      { id: 't049', date: '2023-10-15', location: '天目山', description: '采挖石菖蒲', operator: '吴大哥' },
      { id: 't050', date: '2023-10-22', location: '临安药材市场', description: '收购清洗', operator: '郑老板' },
      { id: 't051', date: '2024-02-25', location: '妙香坊仓库', description: '入库验收', operator: '王掌柜' }
    ]
  },
  {
    id: 'm017',
    name: '艾叶',
    category: '香料',
    stock: 3000,
    unit: 'g',
    minStock: 1000,
    origin: '湖北蕲春',
    supplier: '蕲春艾草种植基地',
    description: '湖北蕲春三年陈艾，香气浓郁，温经散寒，为端午艾香主要原料。',
    quality: '特级',
    purchaseDate: '2024-05-01',
    price: 28,
    imageId: 582,
    traceability: [
      { id: 't052', date: '2021-06-05', location: '蕲春', description: '端午采收艾草', operator: '田师傅' },
      { id: 't053', date: '2021-06-12', location: '蕲春加工厂', description: '晾晒陈化', operator: '管老板' },
      { id: 't054', date: '2024-05-01', location: '妙香坊仓库', description: '入库验收', operator: '王掌柜' }
    ]
  }
];

export const materialCategories = ['全部', '香料', '粘合剂', '辅料', '包装材料'];

export const getMaterialById = (id: string): Material | undefined => {
  return materialList.find(m => m.id === id);
};

export const getLowStockMaterials = (): Material[] => {
  return materialList.filter(m => m.stock <= m.minStock);
};
