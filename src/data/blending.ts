import type { BlendingRecord, AgingItem } from '@/types';

export const blendingList: BlendingRecord[] = [
  {
    id: 'b001',
    formulaId: 'f001',
    formulaName: '沉水古方',
    batchNo: 'X20240515001',
    produceDate: '2024-05-15',
    operator: '王掌柜',
    ingredients: [
      { materialId: 'm001', materialName: '奇楠沉香', usage: 40, unit: 'g', lossRate: 5 },
      { materialId: 'm002', materialName: '老山檀香', usage: 25, unit: 'g', lossRate: 3 },
      { materialId: 'm003', materialName: '龙涎香', usage: 5, unit: 'g', lossRate: 2 },
      { materialId: 'm004', materialName: '安息香', usage: 10, unit: 'g', lossRate: 4 },
      { materialId: 'm005', materialName: '乳香', usage: 10, unit: 'g', lossRate: 3 },
      { materialId: 'm013', materialName: '榆树皮粉', usage: 10, unit: 'g', lossRate: 2 }
    ],
    craftSteps: [
      { step: 1, name: '选料', description: '精选各味香料，去除杂质', duration: 2, unit: '小时', isCompleted: true, completeTime: '2024-05-15 09:00' },
      { step: 2, name: '研磨', description: '依次研磨成粉，过120目筛', duration: 4, unit: '小时', isCompleted: true, completeTime: '2024-05-15 14:00' },
      { step: 3, name: '混合', description: '按比例混合均匀', duration: 1, unit: '小时', isCompleted: true, completeTime: '2024-05-15 16:00' },
      { step: 4, name: '醒香', description: '加蜂蜜调和成团，静置醒香', duration: 72, unit: '小时', isCompleted: true, completeTime: '2024-05-18 16:00' },
      { step: 5, name: '制香', description: '搓制成线香', duration: 6, unit: '小时', isCompleted: true, completeTime: '2024-05-19 18:00' },
      { step: 6, name: '阴干', description: '通风阴凉处阴干', duration: 120, unit: '小时', isCompleted: true, completeTime: '2024-05-24 18:00' }
    ],
    status: 'aging',
    totalWeight: 85,
    unit: 'g',
    notes: '本次制香采用新到的奇楠沉香，油脂含量高，香气醇厚。预计窖藏30日后可出窖。',
    imageId: 225
  },
  {
    id: 'b002',
    formulaId: 'f003',
    formulaName: '鹅梨帐中香',
    batchNo: 'X20240510002',
    produceDate: '2024-05-10',
    operator: '李制香师',
    ingredients: [
      { materialId: 'm010', materialName: '沉香', usage: 50, unit: 'g', lossRate: 4 },
      { materialId: 'm011', materialName: '檀香', usage: 20, unit: 'g', lossRate: 3 },
      { materialId: 'm014', materialName: '白蜜', usage: 15, unit: 'g', lossRate: 1 },
      { materialId: 'm013', materialName: '榆树皮粉', usage: 15, unit: 'g', lossRate: 2 }
    ],
    craftSteps: [
      { step: 1, name: '备料', description: '沉香、檀香研末，鹅梨去核', duration: 2, unit: '小时', isCompleted: true, completeTime: '2024-05-10 10:00' },
      { step: 2, name: '蒸制', description: '将香末填入梨中，蒸三次', duration: 6, unit: '小时', isCompleted: true, completeTime: '2024-05-10 18:00' },
      { step: 3, name: '捣香', description: '取出与白蜜、榆树皮粉同捣', duration: 2, unit: '小时', isCompleted: true, completeTime: '2024-05-11 10:00' },
      { step: 4, name: '制丸', description: '制丸如绿豆大', duration: 4, unit: '小时', isCompleted: true, completeTime: '2024-05-11 16:00' },
      { step: 5, name: '阴干', description: '阴干后瓷罐密封', duration: 48, unit: '小时', isCompleted: true, completeTime: '2024-05-13 16:00' }
    ],
    status: 'completed',
    totalWeight: 92,
    unit: 'g',
    notes: '鹅梨选用新鲜河北鸭梨，果香浓郁。成品香丸约500粒。',
    imageId: 292
  },
  {
    id: 'b003',
    formulaId: 'f005',
    formulaName: '驱疫避瘟香',
    batchNo: 'X20240501003',
    produceDate: '2024-05-01',
    operator: '张师傅',
    ingredients: [
      { materialId: 'm015', materialName: '苍术', usage: 25, unit: 'g', lossRate: 5 },
      { materialId: 'm016', materialName: '石菖蒲', usage: 20, unit: 'g', lossRate: 4 },
      { materialId: 'm017', materialName: '艾叶', usage: 20, unit: 'g', lossRate: 6 },
      { materialId: 'm013', materialName: '榆树皮粉', usage: 10, unit: 'g', lossRate: 2 }
    ],
    craftSteps: [
      { step: 1, name: '炮制', description: '所有药材分别炮制', duration: 4, unit: '小时', isCompleted: true, completeTime: '2024-05-01 12:00' },
      { step: 2, name: '研末', description: '研末混合均匀', duration: 2, unit: '小时', isCompleted: true, completeTime: '2024-05-01 16:00' },
      { step: 3, name: '调和', description: '以红枣泥调和', duration: 1, unit: '小时', isCompleted: true, completeTime: '2024-05-01 18:00' },
      { step: 4, name: '制香', description: '制成盘香', duration: 4, unit: '小时', isCompleted: true, completeTime: '2024-05-02 12:00' },
      { step: 5, name: '阴干', description: '阴干即可', duration: 24, unit: '小时', isCompleted: true, completeTime: '2024-05-03 12:00' }
    ],
    status: 'completed',
    totalWeight: 68,
    unit: 'g',
    notes: '换季时使用，净化环境效果好。制成盘香20盘。',
    imageId: 570
  },
  {
    id: 'b004',
    formulaId: 'f008',
    formulaName: '禅悦香',
    batchNo: 'X20240520004',
    produceDate: '2024-05-20',
    operator: '王掌柜',
    ingredients: [
      { materialId: 'm010', materialName: '沉香', usage: 35, unit: 'g', lossRate: 4 },
      { materialId: 'm002', materialName: '老山檀香', usage: 25, unit: 'g', lossRate: 3 },
      { materialId: 'm004', materialName: '安息香', usage: 10, unit: 'g', lossRate: 3 },
      { materialId: 'm013', materialName: '榆树皮粉', usage: 10, unit: 'g', lossRate: 2 }
    ],
    craftSteps: [
      { step: 1, name: '炮制', description: '沉香、檀香隔水蒸制去火性', duration: 4, unit: '小时', isCompleted: true, completeTime: '2024-05-20 14:00' },
      { step: 2, name: '研磨', description: '研末混合', duration: 3, unit: '小时', isCompleted: true, completeTime: '2024-05-20 18:00' },
      { step: 3, name: '调和', description: '以泉水调和', duration: 1, unit: '小时', isCompleted: true, completeTime: '2024-05-20 20:00' },
      { step: 4, name: '捶打', description: '反复捶打200次', duration: 2, unit: '小时', isCompleted: true, completeTime: '2024-05-21 10:00' },
      { step: 5, name: '制香', description: '制成线香', duration: 4, unit: '小时', isCompleted: false },
      { step: 6, name: '阴干', description: '阴干窖藏', duration: 240, unit: '小时', isCompleted: false }
    ],
    status: 'processing',
    totalWeight: 75,
    unit: 'g',
    notes: '为禅寺定制，需窖藏百日。现已完成捶打工序，待制香。',
    imageId: 312
  },
  {
    id: 'b005',
    formulaId: 'f006',
    formulaName: '红袖添香',
    batchNo: 'X20240420005',
    produceDate: '2024-04-20',
    operator: '李制香师',
    ingredients: [
      { materialId: 'm020', materialName: '玫瑰花', usage: 20, unit: 'g', lossRate: 8 },
      { materialId: 'm021', materialName: '桂花', usage: 15, unit: 'g', lossRate: 6 },
      { materialId: 'm022', materialName: '茉莉', usage: 15, unit: 'g', lossRate: 7 },
      { materialId: 'm002', materialName: '老山檀香', usage: 25, unit: 'g', lossRate: 3 },
      { materialId: 'm013', materialName: '榆树皮粉', usage: 15, unit: 'g', lossRate: 2 }
    ],
    craftSteps: [
      { step: 1, name: '备花', description: '鲜花阴干', duration: 120, unit: '小时', isCompleted: true, completeTime: '2024-04-15 18:00' },
      { step: 2, name: '研磨', description: '与香料同研', duration: 3, unit: '小时', isCompleted: true, completeTime: '2024-04-20 12:00' },
      { step: 3, name: '调和', description: '加榆树皮粉和蜂蜜调和', duration: 1, unit: '小时', isCompleted: true, completeTime: '2024-04-20 14:00' },
      { step: 4, name: '压模', description: '入模压制成牌', duration: 4, unit: '小时', isCompleted: true, completeTime: '2024-04-20 20:00' },
      { step: 5, name: '打磨', description: '脱模后打磨光滑', duration: 2, unit: '小时', isCompleted: true, completeTime: '2024-04-21 12:00' },
      { step: 6, name: '阴干窖藏', description: '阴干窖藏30日', duration: 720, unit: '小时', isCompleted: true, completeTime: '2024-05-21 12:00' }
    ],
    status: 'aging',
    totalWeight: 82,
    unit: 'g',
    notes: '客户定制香牌10枚，花香浓郁。窖藏中，预计6月20日出窖。',
    imageId: 103
  }
];

export const agingList: AgingItem[] = [
  {
    id: 'a001',
    blendingId: 'b001',
    formulaName: '沉水古方',
    batchNo: 'X20240515001',
    startDate: '2024-05-25',
    expectDate: '2024-06-24',
    location: '地下酒窖A区',
    container: '青瓷罐',
    status: 'aging',
    progress: 65,
    notes: '每日检查温湿度，保持温度18-22℃，湿度60-70%。',
    checkRecords: [
      { date: '2024-05-28', checker: '王掌柜', status: '正常', notes: '温湿度适宜，香气初显' },
      { date: '2024-06-03', checker: '王掌柜', status: '正常', notes: '香气渐浓，陈化良好' },
      { date: '2024-06-10', checker: '李制香师', status: '正常', notes: '打开检查，醇厚感增加' }
    ]
  },
  {
    id: 'a002',
    blendingId: 'b005',
    formulaName: '红袖添香',
    batchNo: 'X20240420005',
    startDate: '2024-05-21',
    expectDate: '2024-06-20',
    location: '地下酒窖B区',
    container: '木盒',
    status: 'aging',
    progress: 85,
    notes: '香牌需平放，避免挤压变形。',
    checkRecords: [
      { date: '2024-05-25', checker: '李制香师', status: '正常', notes: '花香依旧，形态完好' },
      { date: '2024-06-01', checker: '李制香师', status: '正常', notes: '香气融合良好' },
      { date: '2024-06-10', checker: '王掌柜', status: '正常', notes: '即将到期，注意观察' }
    ]
  },
  {
    id: 'a003',
    blendingId: 'b004',
    formulaName: '禅悦香',
    batchNo: 'X20240520004',
    startDate: '2024-06-01',
    expectDate: '2024-09-08',
    location: '地下酒窖C区',
    container: '紫砂罐',
    status: 'aging',
    progress: 15,
    notes: '为禅寺定制，需窖藏百日，耐心等待。',
    checkRecords: [
      { date: '2024-06-05', checker: '王掌柜', status: '正常', notes: '初期陈化，火气渐消' },
      { date: '2024-06-12', checker: '王掌柜', status: '正常', notes: '香气趋于沉静' }
    ]
  },
  {
    id: 'a004',
    blendingId: 'b002',
    formulaName: '鹅梨帐中香',
    batchNo: 'X20240510002',
    startDate: '2024-05-15',
    expectDate: '2024-06-14',
    location: '地下酒窖A区',
    container: '瓷瓶',
    status: 'aging',
    progress: 95,
    notes: '即将到期，准备出窖。',
    checkRecords: [
      { date: '2024-05-20', checker: '李制香师', status: '正常', notes: '梨香与香韵融合' },
      { date: '2024-05-30', checker: '李制香师', status: '正常', notes: '香气清甜温润' },
      { date: '2024-06-10', checker: '王掌柜', status: '可出窖', notes: '陈化完成，香气最佳' }
    ]
  }
];

export const getBlendingById = (id: string): BlendingRecord | undefined => {
  return blendingList.find(b => b.id === id);
};

export const getAgingById = (id: string): AgingItem | undefined => {
  return agingList.find(a => a.id === id);
};
