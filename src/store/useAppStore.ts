import { create } from 'zustand';
import type { Formula, Material, BlendingRecord, AgingItem, Order, Customer, SalesRecord, ScentTestRecord, Activity, StatisticsData } from '@/types';
import { formulaList } from '@/data/formula';
import { materialList, getLowStockMaterials } from '@/data/material';
import { blendingList, agingList } from '@/data/blending';
import { orderList } from '@/data/order';
import { customerList } from '@/data/customer';
import { salesList, scentTestList, activityList, statisticsData } from '@/data/sales';

interface AppState {
  formulas: Formula[];
  materials: Material[];
  blendingRecords: BlendingRecord[];
  agingItems: AgingItem[];
  orders: Order[];
  customers: Customer[];
  salesRecords: SalesRecord[];
  scentTestRecords: ScentTestRecord[];
  activities: Activity[];
  statistics: StatisticsData;
  toggleFavorite: (formulaId: string) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  addBlendingRecord: (record: BlendingRecord) => void;
  updateAgingProgress: (agingId: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  formulas: formulaList,
  materials: materialList,
  blendingRecords: blendingList,
  agingItems: agingList,
  orders: orderList,
  customers: customerList,
  salesRecords: salesList,
  scentTestRecords: scentTestList,
  activities: activityList,
  statistics: statisticsData,

  toggleFavorite: (formulaId: string) =>
    set((state) => ({
      formulas: state.formulas.map((f) =>
        f.id === formulaId ? { ...f, isFavorite: !f.isFavorite } : f
      ),
    })),

  updateOrderStatus: (orderId: string, status: Order['status']) =>
    set((state) => ({
      orders: state.orders.map((o) =>
        o.id === orderId ? { ...o, status } : o
      ),
    })),

  addBlendingRecord: (record: BlendingRecord) =>
    set((state) => ({
      blendingRecords: [record, ...state.blendingRecords],
    })),

  updateAgingProgress: (agingId: string) =>
    set((state) => ({
      agingItems: state.agingItems.map((a) => {
        if (a.id !== agingId) return a;
        const newProgress = Math.min(100, a.progress + 5);
        return { ...a, progress: newProgress, status: newProgress >= 100 ? 'completed' : a.status };
      }),
    })),
}));
