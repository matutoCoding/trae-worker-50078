import React, { useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useAppStore } from '@/store/useAppStore';
import PageHeader from '@/components/PageHeader';
import { formatPrice, formatDate, isAgingExpiringSoon, getStockStatus } from '@/utils';
import { getLowStockMaterials } from '@/data/material';
import styles from './index.module.scss';

interface Reminder {
  id: string;
  type: 'warning' | 'info' | 'success';
  icon: string;
  title: string;
  desc: string;
  action?: string;
}

interface QuickItem {
  id: string;
  icon: string;
  label: string;
  iconClass: string;
  badge?: number;
  path: string;
}

const WorkspacePage: React.FC = () => {
  const salesRecords = useAppStore((state) => state.salesRecords);
  const orders = useAppStore((state) => state.orders);
  const agingItems = useAppStore((state) => state.agingItems);
  const materials = useAppStore((state) => state.materials);
  const customers = useAppStore((state) => state.customers);
  const scentTests = useAppStore((state) => state.scentTests);
  const activities = useAppStore((state) => state.activities);

  const todaySales = useMemo(() => {
    return salesRecords
      .filter(r => r.date === formatDate(new Date()))
      .reduce((sum, r) => sum + r.amount, 0);
  }, [salesRecords]);

  const monthSales = useMemo(() => {
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    return salesRecords
      .filter(r => new Date(r.date) >= monthStart)
      .reduce((sum, r) => sum + r.amount, 0);
  }, [salesRecords]);

  const reminders = useMemo((): Reminder[] => {
    const list: Reminder[] = [];

    const lowStock = getLowStockMaterials();
    if (lowStock.length > 0) {
      list.push({
        id: 'low-stock',
        type: 'warning',
        icon: '⚠️',
        title: `${lowStock.length} 种原料库存不足`,
        desc: `${lowStock.map(m => m.name).join('、')} 需要及时采购`,
        action: '/pages/material/index'
      });
    }

    const expiringAging = agingItems.filter(a =>
      isAgingExpiringSoon(a.expectDate) && a.status === 'aging'
    );
    if (expiringAging.length > 0) {
      list.push({
        id: 'expiring-aging',
        type: 'info',
        icon: '⏰',
        title: `${expiringAging.length} 个窖藏即将到期`,
        desc: `${expiringAging.map(a => a.formulaName).join('、')} 即将出窖`,
        action: '/pages/aging-detail/index'
      });
    }

    const pendingOrders = orders.filter(o => o.status === 'pending');
    if (pendingOrders.length > 0) {
      list.push({
        id: 'pending-orders',
        type: 'success',
        icon: '📋',
        title: `${pendingOrders.length} 个订单待确认`,
        desc: `请及时处理客户定制需求`,
        action: '/pages/order/index'
      });
    }

    if (list.length === 0) {
      list.push({
        id: 'all-good',
        type: 'success',
        icon: '✨',
        title: '今日诸事皆宜',
        desc: '没有待处理事项，安心制香吧'
      });
    }

    return list;
  }, [materials, agingItems, orders]);

  const quickItems = useMemo((): QuickItem[] => {
    return [
      {
        id: 'sales-ledger',
        icon: '📊',
        label: '销售台账',
        iconClass: 'ledger',
        path: '/pages/sales-ledger/index'
      },
      {
        id: 'customer-fragrance',
        icon: '👥',
        label: '客户香谱',
        iconClass: 'customer',
        path: '/pages/customer-fragrance/index'
      },
      {
        id: 'activity',
        icon: '🎐',
        label: '香事活动',
        iconClass: 'activity',
        badge: activities.length,
        path: '/pages/activity/index'
      },
      {
        id: 'scent-test',
        icon: '🌸',
        label: '试香记录',
        iconClass: 'test',
        path: '/pages/scent-test/index'
      }
    ];
  }, [activities]);

  const latestSales = useMemo(() => {
    return [...salesRecords]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 3);
  }, [salesRecords]);

  const handleReminderClick = (reminder: Reminder) => {
    if (reminder.action) {
      Taro.navigateTo({ url: reminder.action });
    }
  };

  const handleQuickItemClick = (item: QuickItem) => {
    Taro.navigateTo({ url: item.path });
  };

  const handleRefresh = () => {
    Taro.showToast({ title: '刷新成功', icon: 'success' });
    Taro.stopPullDownRefresh();
  };

  React.useEffect(() => {
    Taro.eventCenter.on('onPullDownRefresh', handleRefresh);
    return () => {
      Taro.eventCenter.off('onPullDownRefresh', handleRefresh);
    };
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 6) return '夜深了';
    if (hour < 12) return '早上好';
    if (hour < 14) return '中午好';
    if (hour < 18) return '下午好';
    return '晚上好';
  };

  return (
    <ScrollView
      className={styles.page}
      scrollY
      enhanced
      showScrollbar={false}
    >
      <View className="pageContainer">
        <PageHeader
          title="工作台"
          subtitle="制香工坊一日之计在于晨"
        />

        <View className={styles.summarySection}>
          <View className={styles.summaryHeader}>
            <View className={styles.welcome}>
              <Text className={styles.greeting}>{getGreeting()}，制香师</Text>
              <Text className={styles.date}>{formatDate(new Date(), 'full')}</Text>
            </View>
            <View className={styles.weather}>
              ☀️ 宜制香
            </View>
          </View>
          <View className={styles.summaryStats}>
            <View className={styles.statItem}>
              <Text className={styles.statLabel}>今日销售额</Text>
              <Text className={styles.statValue}>
                {formatPrice(todaySales)}
                <Text className={styles.unit}>元</Text>
              </Text>
            </View>
            <View className={styles.statItem}>
              <Text className={styles.statLabel}>本月销售额</Text>
              <Text className={styles.statValue}>
                {formatPrice(monthSales)}
                <Text className={styles.unit}>元</Text>
              </Text>
            </View>
          </View>
        </View>

        <View className={styles.reminderSection}>
          <Text className={styles.sectionTitle}>待办提醒</Text>
          <View className={styles.reminderList}>
            {reminders.map((reminder) => (
              <View
                key={reminder.id}
                className={styles.reminderItem}
                onClick={() => handleReminderClick(reminder)}
              >
                <View className={`${styles.reminderIcon} ${styles[reminder.type]}`}>
                  <Text>{reminder.icon}</Text>
                </View>
                <View className={styles.reminderContent}>
                  <Text className={styles.reminderTitle}>{reminder.title}</Text>
                  <Text className={styles.reminderDesc}>{reminder.desc}</Text>
                </View>
                {reminder.action && (
                  <Text className={styles.reminderArrow}>›</Text>
                )}
              </View>
            ))}
          </View>
        </View>

        <View className={styles.quickAccessSection}>
          <Text className={styles.sectionTitle}>快捷入口</Text>
          <View className={styles.gridContainer}>
            {quickItems.map((item) => (
              <View
                key={item.id}
                className={styles.gridItem}
                onClick={() => handleQuickItemClick(item)}
              >
                <View className={`${styles.itemIcon} ${styles[item.iconClass]}`}>
                  <Text>{item.icon}</Text>
                  {item.badge && item.badge > 0 && (
                    <View className={styles.badge}>
                      <Text>{item.badge}</Text>
                    </View>
                  )}
                </View>
                <Text className={styles.itemLabel}>{item.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.latestSection}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>最近销售</Text>
            <Text
              className={styles.viewAll}
              onClick={() => Taro.navigateTo({ url: '/pages/sales-ledger/index' })}
            >
              查看全部
            </Text>
          </View>
          <View className={styles.latestList}>
            {latestSales.map((record) => (
              <View
                key={record.id}
                className={styles.latestItem}
                onClick={() => Taro.navigateTo({ url: `/pages/sales-ledger/index?id=${record.id}` })}
              >
                <View className={styles.itemInfo}>
                  <Text className={styles.itemName}>{record.productName}</Text>
                  <Text className={styles.itemMeta}>
                    {record.customerName} · {formatDate(record.date)}
                  </Text>
                </View>
                <Text className={styles.itemAmount}>
                  +{formatPrice(record.amount)}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default WorkspacePage;
