import dayjs from 'dayjs';

export const formatDate = (date: string | Date, format = 'YYYY-MM-DD'): string => {
  return dayjs(date).format(format);
};

export const formatDateTime = (date: string | Date, format = 'YYYY-MM-DD HH:mm'): string => {
  return dayjs(date).format(format);
};

export const getDaysDiff = (date1: string | Date, date2: string | Date): number => {
  return dayjs(date1).diff(dayjs(date2), 'day');
};

export const getStatusText = (status: string): string => {
  const statusMap: Record<string, string> = {
    pending: '待处理',
    processing: '处理中',
    completed: '已完成',
    aging: '窖藏中',
    delivered: '已交付',
    cancelled: '已取消',
    upcoming: '即将开始',
    ongoing: '进行中',
    extended: '延长期'
  };
  return statusMap[status] || status;
};

export const getStatusColor = (status: string): string => {
  const colorMap: Record<string, string> = {
    pending: '#D2691E',
    processing: '#8B4513',
    completed: '#2E8B57',
    aging: '#8B4513',
    delivered: '#2E8B57',
    cancelled: '#B22222',
    upcoming: '#D2691E',
    ongoing: '#8B4513',
    extended: '#A0522D'
  };
  return colorMap[status] || '#8B4513';
};

export const getImageUrl = (id: number, width = 300, height = 300): string => {
  return `https://picsum.photos/id/${id}/${width}/${height}`;
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const generateBatchNo = (): string => {
  return `X${dayjs().format('YYYYMMDD')}${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;
};

export const generateOrderNo = (): string => {
  return `DD${dayjs().format('YYYYMMDDHHmmss')}`;
};

export const getStockStatus = (stock: number, minStock: number): { status: 'ok' | 'warning' | 'danger'; text: string } => {
  if (stock <= 0) {
    return { status: 'danger', text: '已断货' };
  }
  if (stock <= minStock) {
    return { status: 'warning', text: '库存不足' };
  }
  return { status: 'ok', text: '库存充足' };
};

export const calculateAgingProgress = (startDate: string, expectDate: string): number => {
  const now = dayjs();
  const start = dayjs(startDate);
  const end = dayjs(expectDate);
  const total = end.diff(start, 'day');
  const elapsed = now.diff(start, 'day');
  if (total <= 0) return 100;
  const progress = Math.min(100, Math.max(0, (elapsed / total) * 100));
  return Math.round(progress);
};

export const isAgingExpiringSoon = (expectDate: string, days = 7): boolean => {
  const diff = getDaysDiff(expectDate, dayjs());
  return diff >= 0 && diff <= days;
};

export const formatPrice = (price: number): string => {
  return `¥${price.toFixed(2)}`;
};

export const formatWeight = (weight: number, unit: string): string => {
  return `${weight}${unit}`;
};
