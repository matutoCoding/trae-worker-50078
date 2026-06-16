import type { Order } from '@/types';

export const orderList: Order[] = [
  {
    id: 'o001',
    orderNo: 'DD20240610001',
    customerName: '陈女士',
    customerPhone: '138****8888',
    type: 'custom',
    status: 'processing',
    formulaId: 'f006',
    formulaName: '红袖添香',
    customRequirements: '希望香味偏淡雅一些，玫瑰香不要太浓，增加一点檀香的比重。香牌形状选择莲花形，10枚，其中5枚需要刻字。',
    quantity: 10,
    unit: '枚',
    price: 2880,
    paidAmount: 1440,
    createTime: '2024-06-10 14:30',
    expectDate: '2024-07-05',
    progress: [
      { step: 1, name: '确认订单', status: 'completed', time: '2024-06-10 15:00' },
      { step: 2, name: '采购原料', status: 'completed', time: '2024-06-12 10:00' },
      { step: 3, name: '制作香牌', status: 'processing', time: '2024-06-15 09:00' },
      { step: 4, name: '窖藏陈化', status: 'pending' },
      { step: 5, name: '交付客户', status: 'pending' }
    ],
    notes: '老客户，VIP会员，需特别重视。刻字内容：5枚刻"静"，5枚刻"雅"。'
  },
  {
    id: 'o002',
    orderNo: 'DD20240608002',
    customerName: '张先生',
    customerPhone: '139****6666',
    type: 'custom',
    status: 'pending',
    formulaId: 'f001',
    formulaName: '沉水古方',
    customRequirements: '定制线香200克，包装要精致，作为商务礼品赠送客户。希望能在香筒上刻上公司logo。',
    quantity: 200,
    unit: 'g',
    price: 5800,
    paidAmount: 2900,
    createTime: '2024-06-08 10:15',
    expectDate: '2024-07-15',
    progress: [
      { step: 1, name: '确认订单', status: 'completed', time: '2024-06-08 11:00' },
      { step: 2, name: '采购原料', status: 'pending' },
      { step: 3, name: '制作线香', status: 'pending' },
      { step: 4, name: '窖藏陈化', status: 'pending' },
      { step: 5, name: '交付客户', status: 'pending' }
    ],
    notes: '新客户，经朋友介绍来的。报价已确认，logo设计稿待客户提供。'
  },
  {
    id: 'o003',
    orderNo: 'DD20240605003',
    customerName: '王居士',
    customerPhone: '135****9999',
    type: 'custom',
    status: 'processing',
    formulaId: 'f008',
    formulaName: '禅悦香',
    customRequirements: '为禅寺法会定制，需要500克线香。要求香气沉静，不冲不淡，适合长时间诵经使用。',
    quantity: 500,
    unit: 'g',
    price: 12000,
    paidAmount: 6000,
    createTime: '2024-06-05 09:00',
    expectDate: '2024-09-10',
    progress: [
      { step: 1, name: '确认订单', status: 'completed', time: '2024-06-05 10:00' },
      { step: 2, name: '采购原料', status: 'completed', time: '2024-06-06 14:00' },
      { step: 3, name: '制作线香', status: 'processing', time: '2024-06-10 08:00' },
      { step: 4, name: '窖藏陈化', status: 'pending' },
      { step: 5, name: '交付客户', status: 'pending' }
    ],
    notes: '寺庙大单，需严格按照传统工艺制作，窖藏时间要充足，确保品质。'
  },
  {
    id: 'o004',
    orderNo: 'DD20240601004',
    customerName: '李女士',
    customerPhone: '137****5555',
    type: 'ready',
    status: 'completed',
    formulaName: '鹅梨帐中香',
    quantity: 3,
    unit: '瓶',
    price: 864,
    paidAmount: 864,
    createTime: '2024-06-01 16:20',
    expectDate: '2024-06-15',
    progress: [
      { step: 1, name: '确认订单', status: 'completed', time: '2024-06-01 16:30' },
      { step: 2, name: '准备货品', status: 'completed', time: '2024-06-02 10:00' },
      { step: 3, name: '包装发货', status: 'completed', time: '2024-06-03 14:00' },
      { step: 4, name: '客户签收', status: 'completed', time: '2024-06-05 11:00' }
    ],
    notes: '购买成品香丸，已发货并签收。客户反馈很好，说要复购。'
  },
  {
    id: 'o005',
    orderNo: 'DD20240528005',
    customerName: '赵先生',
    customerPhone: '136****7777',
    type: 'custom',
    status: 'delivered',
    formulaId: 'f003',
    formulaName: '鹅梨帐中香',
    customRequirements: '定制香丸2瓶，作为生日礼物送给妻子。希望包装精美，附上贺卡。',
    quantity: 2,
    unit: '瓶',
    price: 960,
    paidAmount: 960,
    createTime: '2024-05-28 11:30',
    expectDate: '2024-06-10',
    progress: [
      { step: 1, name: '确认订单', status: 'completed', time: '2024-05-28 12:00' },
      { step: 2, name: '采购原料', status: 'completed', time: '2024-05-29 10:00' },
      { step: 3, name: '制作香丸', status: 'completed', time: '2024-05-30 16:00' },
      { step: 4, name: '窖藏陈化', status: 'completed', time: '2024-06-08 16:00' },
      { step: 5, name: '交付客户', status: 'completed', time: '2024-06-09 10:00' }
    ],
    notes: '客户生日当天送达，反馈妻子非常喜欢。贺卡内容："愿这馨香，伴你每一个美好的日子。"'
  },
  {
    id: 'o006',
    orderNo: 'DD20240612006',
    customerName: '刘女士',
    customerPhone: '133****4444',
    type: 'ready',
    status: 'pending',
    formulaName: '清心柏子',
    quantity: 5,
    unit: '盒',
    price: 1240,
    paidAmount: 0,
    createTime: '2024-06-12 09:00',
    expectDate: '2024-06-15',
    progress: [
      { step: 1, name: '确认订单', status: 'pending' },
      { step: 2, name: '准备货品', status: 'pending' },
      { step: 3, name: '包装发货', status: 'pending' },
      { step: 4, name: '客户签收', status: 'pending' }
    ],
    notes: '微信咨询后下单，待确认收款后发货。'
  }
];

export const getOrderById = (id: string): Order | undefined => {
  return orderList.find(o => o.id === id);
};

export const getOrdersByStatus = (status: Order['status']): Order[] => {
  return orderList.filter(o => o.status === status);
};
