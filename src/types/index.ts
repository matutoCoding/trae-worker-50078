// 香方类型
export interface Formula {
  id: string;
  name: string;
  category: string;
  description: string;
  ingredients: FormulaIngredient[];
  craft: string;
  effect: string;
  origin: string;
  createTime: string;
  isFavorite: boolean;
  imageId: number;
}

export interface FormulaIngredient {
  materialId: string;
  materialName: string;
  proportion: number;
  unit: string;
}

// 原料类型
export interface Material {
  id: string;
  name: string;
  category: string;
  stock: number;
  unit: string;
  minStock: number;
  origin: string;
  supplier: string;
  description: string;
  quality: string;
  purchaseDate: string;
  price: number;
  imageId: number;
  traceability: TraceabilityRecord[];
}

export interface TraceabilityRecord {
  id: string;
  date: string;
  location: string;
  description: string;
  operator: string;
}

// 配香记录类型
export interface BlendingRecord {
  id: string;
  formulaId: string;
  formulaName: string;
  batchNo: string;
  produceDate: string;
  operator: string;
  ingredients: BlendingIngredient[];
  craftSteps: CraftStep[];
  status: 'pending' | 'processing' | 'completed' | 'aging';
  totalWeight: number;
  unit: string;
  notes: string;
  imageId: number;
}

export interface BlendingIngredient {
  materialId: string;
  materialName: string;
  usage: number;
  unit: string;
  lossRate: number;
}

export interface CraftStep {
  step: number;
  name: string;
  description: string;
  duration: number;
  unit: string;
  isCompleted: boolean;
  completeTime?: string;
}

// 窖藏类型
export interface AgingItem {
  id: string;
  blendingId: string;
  formulaName: string;
  batchNo: string;
  startDate: string;
  expectDate: string;
  location: string;
  container: string;
  status: 'aging' | 'completed' | 'extended';
  progress: number;
  notes: string;
  checkRecords: AgingCheckRecord[];
}

export interface AgingCheckRecord {
  date: string;
  checker: string;
  status: string;
  notes: string;
}

// 订单类型
export interface Order {
  id: string;
  orderNo: string;
  customerName: string;
  customerPhone: string;
  type: 'custom' | 'ready';
  status: 'pending' | 'processing' | 'completed' | 'delivered' | 'cancelled';
  formulaId?: string;
  formulaName?: string;
  customRequirements?: string;
  quantity: number;
  unit: string;
  price: number;
  paidAmount: number;
  createTime: string;
  expectDate: string;
  progress: OrderProgress[];
  notes: string;
}

export interface OrderProgress {
  step: number;
  name: string;
  status: 'pending' | 'processing' | 'completed';
  time?: string;
}

// 客户类型
export interface Customer {
  id: string;
  name: string;
  phone: string;
  fragrancePreferences: string[];
  allergies: string[];
  memberLevel: string;
  createTime: string;
  fragranceList: CustomerFragrance[];
}

export interface CustomerFragrance {
  id: string;
  name: string;
  formulaId: string;
  formulaName: string;
  createTime: string;
  description: string;
  rating: number;
  tags: string[];
}

// 销售记录类型
export interface SalesRecord {
  id: string;
  date: string;
  type: 'retail' | 'custom' | 'activity';
  productName: string;
  customerName: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalAmount: number;
  paymentMethod: string;
  operator: string;
  notes: string;
}

// 试香记录类型
export interface ScentTestRecord {
  id: string;
  date: string;
  customerName: string;
  formulaName: string;
  fragranceProfile: string;
  topNotes: string;
  heartNotes: string;
  baseNotes: string;
  longevity: number;
  sillage: number;
  rating: number;
  comment: string;
  suggestions: string;
}

// 活动类型
export interface Activity {
  id: string;
  title: string;
  type: string;
  date: string;
  time: string;
  location: string;
  maxParticipants: number;
  currentParticipants: number;
  description: string;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  fee: number;
  participants: ActivityParticipant[];
  imageId: number;
}

export interface ActivityParticipant {
  id: string;
  name: string;
  phone: string;
  signUpTime: string;
  status: 'signed' | 'attended' | 'absent';
}

// 统计数据类型
export interface StatisticsData {
  totalFormulas: number;
  totalMaterials: number;
  lowStockCount: number;
  pendingOrders: number;
  agingItems: number;
  todaySales: number;
  monthSales: number;
  totalCustomers: number;
  upcomingActivities: number;
}

export type MaterialCategory = '香料' | '粘合剂' | '辅料' | '包装材料';
export type FormulaCategory = '和香' | '单方' | '香丸' | '香牌' | '香粉';
