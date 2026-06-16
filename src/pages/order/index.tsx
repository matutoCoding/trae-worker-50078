import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import { useAppStore } from '@/store/useAppStore';
import PageHeader from '@/components/PageHeader';
import OrderCard from '@/components/OrderCard';
import EmptyState from '@/components/EmptyState';
import { formatPrice } from '@/utils';
import styles from './index.module.scss';

type TabType = 'all' | 'pending' | 'making' | 'delivering' | 'completed' | 'cancelled';

const OrderPage: React.FC = () => {
  const orders = useAppStore((state) => state.orders);
  const customers = useAppStore((state) => state.customers);
  const [activeTab, setActiveTab] = useState<TabType>('all');

  const stats = useMemo(() => {
    const pending = orders.filter(o => o.status === 'pending').length;
    const making = orders.filter(o => o.status === 'making').length;
    const delivering = orders.filter(o => o.status === 'delivering').length;
    const completed = orders.filter(o => o.status === 'completed').length;
    return { pending, making, delivering, completed };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    let result = [...orders];
    if (activeTab !== 'all') {
      result = result.filter(o => o.status === activeTab);
    }
    return result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [orders, activeTab]);

  const totalAmount = useMemo(() => {
    return orders.reduce((sum, o) => sum + o.totalAmount, 0);
  }, [orders]);

  const handleAddOrder = () => {
    Taro.showToast({ title: '新增订单功能开发中', icon: 'none' });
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

  const tabs: { key: TabType; label: string }[] = [
    { key: 'all', label: '全部' },
    { key: 'pending', label: '待确认' },
    { key: 'making', label: '制作中' },
    { key: 'delivering', label: '配送中' },
    { key: 'completed', label: '已完成' },
    { key: 'cancelled', label: '已取消' }
  ];

  return (
    <ScrollView
      className={styles.page}
      scrollY
      enhanced
      showScrollbar={false}
    >
      <View className="pageContainer">
        <PageHeader
          title="订单管理"
          subtitle={`今日订单 ${orders.length} 单，总额 ${formatPrice(totalAmount)}`}
        />

        <View className={styles.statsSection}>
          <View
            className={styles.statCard}
            onClick={() => setActiveTab('pending')}
          >
            <Text className={styles.statValue}>{stats.pending}</Text>
            <Text className={styles.statLabel}>待确认</Text>
          </View>
          <View
            className={styles.statCard}
            onClick={() => setActiveTab('making')}
          >
            <Text className={styles.statValue}>{stats.making}</Text>
            <Text className={styles.statLabel}>制作中</Text>
          </View>
          <View
            className={styles.statCard}
            onClick={() => setActiveTab('delivering')}
          >
            <Text className={styles.statValue}>{stats.delivering}</Text>
            <Text className={styles.statLabel}>配送中</Text>
          </View>
          <View
            className={styles.statCard}
            onClick={() => setActiveTab('completed')}
          >
            <Text className={styles.statValue}>{stats.completed}</Text>
            <Text className={styles.statLabel}>已完成</Text>
          </View>
        </View>

        <View className={styles.tabSection}>
          <ScrollView
            className={styles.tabs}
            scrollX
            enhanced
            showScrollbar={false}
          >
            {tabs.map((tab) => (
              <View
                key={tab.key}
                className={classnames(styles.tabItem, activeTab === tab.key && styles.active)}
                onClick={() => setActiveTab(tab.key)}
              >
                <Text className={styles.tabText}>{tab.label}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        <View className={styles.listSection}>
          <View className={styles.listHeader}>
            <Text className={styles.listTitle}>
              {tabs.find(t => t.key === activeTab)?.label}订单
            </Text>
            <Text className={styles.listCount}>共 {filteredOrders.length} 单</Text>
          </View>

          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))
          ) : (
            <View className={styles.emptyWrapper}>
              <EmptyState
                title="暂无订单"
                description="点击右下角按钮创建新订单"
              />
            </View>
          )}
        </View>

        <Button
          className={styles.fabButton}
          onClick={handleAddOrder}
        >
          +
        </Button>
      </View>
    </ScrollView>
  );
};

export default OrderPage;
