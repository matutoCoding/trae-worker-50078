import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, Input, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import { useAppStore } from '@/store/useAppStore';
import { materialCategories, getLowStockMaterials } from '@/data/material';
import PageHeader from '@/components/PageHeader';
import MaterialCard from '@/components/MaterialCard';
import EmptyState from '@/components/EmptyState';
import { formatPrice } from '@/utils';
import styles from './index.module.scss';

const MaterialPage: React.FC = () => {
  const materials = useAppStore((state) => state.materials);
  const [activeCategory, setActiveCategory] = useState('全部');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [showLowStockOnly, setShowLowStockOnly] = useState(false);

  const lowStockMaterials = useMemo(() => getLowStockMaterials(), [materials]);
  const lowStockCount = lowStockMaterials.length;

  const filteredMaterials = useMemo(() => {
    let result = showLowStockOnly ? lowStockMaterials : [...materials];

    if (activeCategory !== '全部') {
      result = result.filter(m => m.category === activeCategory);
    }

    if (searchKeyword) {
      const keyword = searchKeyword.toLowerCase();
      result = result.filter(m =>
        m.name.toLowerCase().includes(keyword) ||
        m.origin.toLowerCase().includes(keyword) ||
        m.supplier.toLowerCase().includes(keyword) ||
        m.description.toLowerCase().includes(keyword)
      );
    }

    return result.sort((a, b) => {
      const aStatus = a.stock <= a.minStock ? 0 : 1;
      const bStatus = b.stock <= b.minStock ? 0 : 1;
      return aStatus - bStatus;
    });
  }, [materials, lowStockMaterials, activeCategory, searchKeyword, showLowStockOnly]);

  const totalValue = useMemo(() => {
    return materials.reduce((sum, m) => sum + m.stock * m.price, 0);
  }, [materials]);

  const handleRefresh = () => {
    Taro.showToast({ title: '刷新成功', icon: 'success' });
    Taro.stopPullDownRefresh();
  };

  const handleAddMaterial = () => {
    Taro.showToast({ title: '新增原料功能开发中', icon: 'none' });
  };

  React.useEffect(() => {
    Taro.eventCenter.on('onPullDownRefresh', handleRefresh);
    return () => {
      Taro.eventCenter.off('onPullDownRefresh', handleRefresh);
    };
  }, []);

  return (
    <ScrollView
      className={styles.page}
      scrollY
      enhanced
      showScrollbar={false}
    >
      <View className="pageContainer">
        <PageHeader
          title="原料库"
          subtitle={`共 ${materials.length} 种原料，库存总值 ${formatPrice(totalValue)}`}
          action={
            <View className={styles.totalValue}>
            </View>
          }
        />

        <View className={styles.headerSection}>
          <View className={styles.searchRow}>
            <View className={styles.searchBar}>
              <Text className={styles.searchIcon}>🔍</Text>
              <Input
                className={styles.searchInput}
                placeholder="搜索原料名称、产地..."
                placeholderStyle="color: #9C8A7A"
                value={searchKeyword}
                onInput={(e) => setSearchKeyword(e.detail.value)}
                confirmType="search"
              />
            </View>
            <Button
              className={styles.addButton}
              onClick={handleAddMaterial}
            >
              +
            </Button>
          </View>

          {lowStockCount > 0 && (
            <View
              className={styles.warningBar}
              onClick={() => setShowLowStockOnly(!showLowStockOnly)}
            >
              <Text className={styles.warningIcon}>⚠️</Text>
              <Text className={styles.warningText}>
                {lowStockCount} 种原料库存不足，请及时采购
              </Text>
              <Text className={styles.viewAll}>
                {showLowStockOnly ? '查看全部' : '查看'}
              </Text>
            </View>
          )}
        </View>

        <View className={styles.categoryTabs}>
          {materialCategories.map((category) => (
            <View
              key={category}
              className={classnames(styles.tabItem, activeCategory === category && styles.active)}
              onClick={() => setActiveCategory(category)}
            >
              <Text className={styles.tabText}>{category}</Text>
            </View>
          ))}
        </View>

        <View className={styles.listSection}>
          <View className={styles.listHeader}>
            <Text className={styles.listTitle}>
              {showLowStockOnly ? '库存预警' : activeCategory === '全部' ? '全部原料' : activeCategory}
            </Text>
            <View className={styles.sortButton}>
              <Text>库存优先</Text>
              <Text className={styles.sortIcon}>↓</Text>
            </View>
          </View>

          {filteredMaterials.length > 0 ? (
            filteredMaterials.map((material) => (
              <MaterialCard key={material.id} material={material} />
            ))
          ) : (
            <View className={styles.emptyWrapper}>
              <EmptyState
                title="未找到相关原料"
                description="试试其他关键词或分类吧"
              />
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );
};

export default MaterialPage;
