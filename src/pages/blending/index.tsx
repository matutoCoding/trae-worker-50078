import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import { useAppStore } from '@/store/useAppStore';
import PageHeader from '@/components/PageHeader';
import StatCard from '@/components/StatCard';
import BlendingCard from '@/components/BlendingCard';
import StatusBadge from '@/components/StatusBadge';
import EmptyState from '@/components/EmptyState';
import { formatDate, isAgingExpiringSoon, formatWeight } from '@/utils';
import styles from './index.module.scss';

type TabType = 'all' | 'processing' | 'completed' | 'aging';

const BlendingPage: React.FC = () => {
  const blendingRecords = useAppStore((state) => state.blendingRecords);
  const agingItems = useAppStore((state) => state.agingItems);
  const [activeTab, setActiveTab] = useState<TabType>('all');

  const stats = useMemo(() => {
    const processing = blendingRecords.filter(r => r.status === 'processing').length;
    const completed = blendingRecords.filter(r => r.status === 'completed').length;
    const aging = agingItems.filter(a => a.status === 'aging').length;
    const expiringSoon = agingItems.filter(a => isAgingExpiringSoon(a.expectDate)).length;
    return { processing, completed, aging, expiringSoon };
  }, [blendingRecords, agingItems]);

  const filteredRecords = useMemo(() => {
    let result = [...blendingRecords];
    if (activeTab === 'processing') {
      result = result.filter(r => r.status === 'processing' || r.status === 'pending');
    } else if (activeTab === 'completed') {
      result = result.filter(r => r.status === 'completed');
    } else if (activeTab === 'aging') {
      result = result.filter(r => r.status === 'aging');
    }
    return result.sort((a, b) => new Date(b.produceDate).getTime() - new Date(a.produceDate).getTime());
  }, [blendingRecords, activeTab]);

  const expiringItems = useMemo(() => {
    return agingItems.filter(a => isAgingExpiringSoon(a.expectDate) && a.status === 'aging');
  }, [agingItems]);

  const handleAddBlending = () => {
    Taro.showToast({ title: '新增配香功能开发中', icon: 'none' });
  };

  const handleViewAging = (agingId: string) => {
    Taro.navigateTo({
      url: `/pages/aging-detail/index?id=${agingId}`
    });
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
    { key: 'processing', label: '制作中' },
    { key: 'completed', label: '已完成' },
    { key: 'aging', label: '窖藏中' }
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
          title="配香"
          subtitle="记录每一次制香，传承匠心工艺"
        />

        <View className={styles.statsSection}>
          <StatCard
            title="制作中"
            value={stats.processing}
            onClick={() => setActiveTab('processing')}
          />
          <StatCard
            title="已完成"
            value={stats.completed}
            onClick={() => setActiveTab('completed')}
          />
          <StatCard
            title="窖藏中"
            value={stats.aging}
            subtitle={stats.expiringSoon > 0 ? `${stats.expiringSoon}个即将到期` : undefined}
            onClick={() => setActiveTab('aging')}
          />
        </View>

        {(expiringItems.length > 0 || agingItems.length > 0) && (
          <View className={styles.agingSection}>
            <View className={styles.sectionHeader}>
              <Text className={styles.sectionTitle}>窖藏管理</Text>
              <Text
                className={styles.viewAll}
                onClick={() => setActiveTab('aging')}
              >
                查看全部
              </Text>
            </View>
            <ScrollView
              className={styles.agingList}
              scrollX
              enhanced
              showScrollbar={false}
            >
              {agingItems.slice(0, 5).map((item) => {
                const expiring = isAgingExpiringSoon(item.expectDate);
                return (
                  <View
                    key={item.id}
                    className={styles.agingCard}
                    onClick={() => handleViewAging(item.id)}
                  >
                    <View className={styles.cardHeader}>
                      <View className={styles.agingInfo}>
                        <Text className={styles.formulaName}>{item.formulaName}</Text>
                        <Text className={styles.batchNo}>批次：{item.batchNo}</Text>
                      </View>
                      <StatusBadge status={item.status} size="sm" />
                    </View>
                    <View className={styles.progressSection}>
                      <View className={styles.progressBar}>
                        <View
                          className={classnames(styles.progressFill, expiring && styles.expiring)}
                          style={{ width: `${item.progress}%` }}
                        ></View>
                      </View>
                      <View className={styles.progressInfo}>
                        <Text className={styles.progressText}>
                          陈化进度 {item.progress}%
                        </Text>
                        {expiring && (
                          <Text className={styles.expiringBadge}>即将到期</Text>
                        )}
                      </View>
                    </View>
                    <View className={styles.agingMeta}>
                      <View className={styles.metaItem}>
                        <Text className={styles.metaLabel}>入窖</Text>
                        <Text className={styles.metaValue}>{formatDate(item.startDate)}</Text>
                      </View>
                      <View className={styles.metaItem}>
                        <Text className={styles.metaLabel}>出窖</Text>
                        <Text className={styles.metaValue}>{formatDate(item.expectDate)}</Text>
                      </View>
                    </View>
                  </View>
                );
              })}
            </ScrollView>
          </View>
        )}

        <View className={styles.tabSection}>
          <View className={styles.tabs}>
            {tabs.map((tab) => (
              <View
                key={tab.key}
                className={classnames(styles.tabItem, activeTab === tab.key && styles.active)}
                onClick={() => setActiveTab(tab.key)}
              >
                <Text className={styles.tabText}>{tab.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.listSection}>
          <View className={styles.listHeader}>
            <Text className={styles.listTitle}>
              {activeTab === 'all' ? '全部配香记录' :
               activeTab === 'processing' ? '制作中' :
               activeTab === 'completed' ? '已完成' : '窖藏中'}
            </Text>
            <Text className={styles.listCount}>共 {filteredRecords.length} 条</Text>
          </View>

          {filteredRecords.length > 0 ? (
            filteredRecords.map((record) => (
              <BlendingCard key={record.id} record={record} />
            ))
          ) : (
            <View className={styles.emptyWrapper}>
              <EmptyState
                title="暂无配香记录"
                description="点击右下角按钮开始第一次制香"
              />
            </View>
          )}
        </View>

        <Button
          className={styles.fabButton}
          onClick={handleAddBlending}
        >
          +
        </Button>
      </View>
    </ScrollView>
  );
};

export default BlendingPage;
