import type { SalesRecord, ScentTestRecord, Activity, StatisticsData } from '@/types';

export const salesList: SalesRecord[] = [
  {
    id: 's001',
    date: '2024-06-12',
    type: 'retail',
    productName: '鹅梨帐中香丸',
    customerName: '李女士',
    quantity: 3,
    unit: '瓶',
    unitPrice: 288,
    totalAmount: 864,
    paymentMethod: '微信',
    operator: '王掌柜',
    notes: '老客户复购，说效果很好'
  },
  {
    id: 's002',
    date: '2024-06-12',
    type: 'custom',
    productName: '红袖添香牌定制',
    customerName: '陈女士',
    quantity: 10,
    unit: '枚',
    unitPrice: 288,
    totalAmount: 2880,
    paymentMethod: '银行转账',
    operator: '王掌柜',
    notes: 'VIP客户定制，已付定金50%'
  },
  {
    id: 's003',
    date: '2024-06-11',
    type: 'retail',
    productName: '清心柏子线香',
    customerName: '周先生',
    quantity: 2,
    unit: '盒',
    unitPrice: 248,
    totalAmount: 496,
    paymentMethod: '支付宝',
    operator: '李制香师',
    notes: '路过进店购买'
  },
  {
    id: 's004',
    date: '2024-06-10',
    type: 'activity',
    productName: '端午香道体验课',
    customerName: '团体（8人）',
    quantity: 8,
    unit: '人',
    unitPrice: 298,
    totalAmount: 2384,
    paymentMethod: '微信',
    operator: '王掌柜',
    notes: '企业团建活动'
  },
  {
    id: 's005',
    date: '2024-06-09',
    type: 'custom',
    productName: '鹅梨帐中香丸定制',
    customerName: '赵先生',
    quantity: 2,
    unit: '瓶',
    unitPrice: 480,
    totalAmount: 960,
    paymentMethod: '现金',
    operator: '王掌柜',
    notes: '生日礼物，包装精美'
  },
  {
    id: 's006',
    date: '2024-06-08',
    type: 'retail',
    productName: '驱疫避瘟香盘',
    customerName: '吴女士',
    quantity: 3,
    unit: '盒',
    unitPrice: 168,
    totalAmount: 504,
    paymentMethod: '微信',
    operator: '李制香师',
    notes: '换季使用，净化空气'
  },
  {
    id: 's007',
    date: '2024-06-07',
    type: 'retail',
    productName: '沉水古方线香',
    customerName: '郑先生',
    quantity: 1,
    unit: '筒',
    unitPrice: 680,
    totalAmount: 680,
    paymentMethod: '银行卡',
    operator: '王掌柜',
    notes: '资深香友，对品质要求高'
  },
  {
    id: 's008',
    date: '2024-06-05',
    type: 'activity',
    productName: '香道入门课',
    customerName: '团体（6人）',
    quantity: 6,
    unit: '人',
    unitPrice: 198,
    totalAmount: 1188,
    paymentMethod: '微信',
    operator: '李制香师',
    notes: '周末体验课'
  }
];

export const scentTestList: ScentTestRecord[] = [
  {
    id: 'st001',
    date: '2024-06-10',
    customerName: '陈女士',
    formulaName: '沉水古方',
    fragranceProfile: '醇厚木质调',
    topNotes: '沉香、乳香',
    heartNotes: '檀香、安息香',
    baseNotes: '龙涎香',
    longevity: 8,
    sillage: 7,
    rating: 5,
    comment: '香气层次丰富，前调清透，中调醇厚，尾调悠长。非常适合静坐冥想时使用。',
    suggestions: '如果能再增加一点乳香的比例，层次感会更好。'
  },
  {
    id: 'st002',
    date: '2024-06-08',
    customerName: '张先生',
    formulaName: '禅悦香',
    fragranceProfile: '沉静木质调',
    topNotes: '沉香',
    heartNotes: '檀香、降真香',
    baseNotes: '安息香',
    longevity: 9,
    sillage: 6,
    rating: 4,
    comment: '香气非常沉静，不冲不淡，确实有助于入静。',
    suggestions: '可以考虑制作成不同规格的包装，方便随身携带。'
  },
  {
    id: 'st003',
    date: '2024-06-05',
    customerName: '李女士',
    formulaName: '鹅梨帐中香',
    fragranceProfile: '清甜果香调',
    topNotes: '梨香、果香',
    heartNotes: '沉香',
    baseNotes: '檀香、蜂蜜',
    longevity: 7,
    sillage: 8,
    rating: 5,
    comment: '太喜欢了！梨香清甜，与沉香完美融合，晚上点一支，整个卧室都香香的，睡眠质量都提高了。',
    suggestions: '希望能推出便携装，出差也能带。'
  }
];

export const activityList: Activity[] = [
  {
    id: 'act001',
    title: '端午香事·佩香祈福',
    type: '节日活动',
    date: '2024-06-10',
    time: '14:00-17:00',
    location: '妙香坊体验空间',
    maxParticipants: 12,
    currentParticipants: 8,
    description: '端午佳节，亲手制作端午香囊，佩香祈福，驱邪避瘟。活动内容包括：香道文化讲解、香囊材料认识、亲手制作香囊、品香体验。',
    status: 'completed',
    fee: 298,
    participants: [
      { id: 'p001', name: '陈女士', phone: '138****8888', signUpTime: '2024-06-01 10:00', status: 'attended' },
      { id: 'p002', name: '李女士', phone: '137****5555', signUpTime: '2024-06-02 14:30', status: 'attended' }
    ],
    imageId: 582
  },
  {
    id: 'act002',
    title: '香道入门体验课',
    type: '体验课',
    date: '2024-06-22',
    time: '10:00-12:00',
    location: '妙香坊体验空间',
    maxParticipants: 8,
    currentParticipants: 5,
    description: '零基础香道入门，认识传统香材，学习基础品香礼仪，体验隔火熏香的雅趣。适合香道爱好者入门。',
    status: 'upcoming',
    fee: 198,
    participants: [
      { id: 'p003', name: '周小姐', phone: '134****3333', signUpTime: '2024-06-10 16:00', status: 'signed' },
      { id: 'p004', name: '王先生', phone: '139****2222', signUpTime: '2024-06-11 09:30', status: 'signed' }
    ],
    imageId: 225
  },
  {
    id: 'act003',
    title: '手工制香体验',
    type: '体验课',
    date: '2024-06-29',
    time: '14:00-17:00',
    location: '妙香坊体验空间',
    maxParticipants: 6,
    currentParticipants: 3,
    description: '从选料到成香，全程体验手工制香的乐趣。亲手制作一筒属于自己的线香，感受传统工艺的魅力。',
    status: 'upcoming',
    fee: 398,
    participants: [
      { id: 'p005', name: '张女士', phone: '136****1111', signUpTime: '2024-06-08 11:00', status: 'signed' }
    ],
    imageId: 292
  },
  {
    id: 'act004',
    title: '夏日雅集·荷香雅韵',
    type: '雅集活动',
    date: '2024-07-06',
    time: '15:00-18:00',
    location: '湖心亭茶社',
    maxParticipants: 15,
    currentParticipants: 8,
    description: '夏日荷花盛开之际，邀约同好，品香论道，听琴赏荷。特别配制荷花香品，共度一段清雅时光。',
    status: 'upcoming',
    fee: 498,
    participants: [],
    imageId: 103
  }
];

export const statisticsData: StatisticsData = {
  totalFormulas: 10,
  totalMaterials: 16,
  lowStockCount: 2,
  pendingOrders: 3,
  agingItems: 4,
  todaySales: 3744,
  monthSales: 18864,
  totalCustomers: 5,
  upcomingActivities: 3
};

export const getSalesByDate = (date: string): SalesRecord[] => {
  return salesList.filter(s => s.date === date);
};

export const getSalesByMonth = (yearMonth: string): SalesRecord[] => {
  return salesList.filter(s => s.date.startsWith(yearMonth));
};
