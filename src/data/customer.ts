import type { Customer } from '@/types';

export const customerList: Customer[] = [
  {
    id: 'c001',
    name: '陈女士',
    phone: '138****8888',
    fragrancePreferences: ['花香调', '木质调'],
    allergies: ['麝香'],
    memberLevel: 'VIP',
    createTime: '2023-08-15',
    fragranceList: [
      {
        id: 'cf001',
        name: '雅韵',
        formulaId: 'f006',
        formulaName: '红袖添香',
        createTime: '2024-01-20',
        description: '专为陈女士调配的个人专属香，以玫瑰、茉莉为主，辅以檀香，优雅温婉。',
        rating: 5,
        tags: ['花香', '优雅', '日常佩戴']
      },
      {
        id: 'cf002',
        name: '清宁',
        formulaId: 'f002',
        formulaName: '清心柏子',
        createTime: '2024-03-10',
        description: '居家日常使用，清香宜人，舒缓情绪。',
        rating: 4,
        tags: ['清香', '居家', '舒缓']
      }
    ]
  },
  {
    id: 'c002',
    name: '张先生',
    phone: '139****6666',
    fragrancePreferences: ['木质调', '东方调'],
    allergies: [],
    memberLevel: '普通',
    createTime: '2024-05-20',
    fragranceList: []
  },
  {
    id: 'c003',
    name: '王居士',
    phone: '135****9999',
    fragrancePreferences: ['木质调', '沉静'],
    allergies: [],
    memberLevel: 'VIP',
    createTime: '2022-12-01',
    fragranceList: [
      {
        id: 'cf003',
        name: '禅定',
        formulaId: 'f008',
        formulaName: '禅悦香',
        createTime: '2023-03-15',
        description: '专为禅寺定制，香气沉静内敛，有助于禅修入定。',
        rating: 5,
        tags: ['禅修', '沉静', '寺庙']
      }
    ]
  },
  {
    id: 'c004',
    name: '李女士',
    phone: '137****5555',
    fragrancePreferences: ['果香调', '花香调'],
    allergies: ['浓烈香料'],
    memberLevel: '普通',
    createTime: '2024-04-10',
    fragranceList: [
      {
        id: 'cf004',
        name: '甜梦',
        formulaId: 'f003',
        formulaName: '鹅梨帐中香',
        createTime: '2024-05-01',
        description: '助眠香，温润甘甜，睡前使用效果佳。',
        rating: 5,
        tags: ['助眠', '甘甜', '卧室']
      }
    ]
  },
  {
    id: 'c005',
    name: '赵先生',
    phone: '136****7777',
    fragrancePreferences: ['东方调', '木质调'],
    allergies: [],
    memberLevel: '普通',
    createTime: '2024-05-15',
    fragranceList: []
  }
];

export const getCustomerById = (id: string): Customer | undefined => {
  return customerList.find(c => c.id === id);
};

export const getCustomerFragrances = (customerId: string) => {
  const customer = customerList.find(c => c.id === customerId);
  return customer?.fragranceList || [];
};
