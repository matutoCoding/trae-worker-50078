import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, Input } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useAppStore } from '@/store/useAppStore';
import { formulaCategories } from '@/data/formula';
import PageHeader from '@/components/PageHeader';
import FormulaCard from '@/components/FormulaCard';
import EmptyState from '@/components/EmptyState';
import styles from './index.module.scss';

const FormulaPage: React.FC = () => {
  const formulas = useAppStore((state) => state.formulas);
  const [activeCategory, setActiveCategory] = useState('全部');
  const [searchKeyword, setSearchKeyword] = useState('');

  const filteredFormulas = useMemo(() => {
    let result = [...formulas];

    if (activeCategory !== '全部') {
      result = result.filter(f => f.category === activeCategory);
    }

    if (searchKeyword) {
      const keyword = searchKeyword.toLowerCase();
      result = result.filter(f =>
        f.name.toLowerCase().includes(keyword) ||
        f.description.toLowerCase().includes(keyword) ||
        f.ingredients.some(i => i.materialName.toLowerCase().includes(keyword)) ||
        f.effect.toLowerCase().includes(keyword)
      );
    }

    return result;
  }, [formulas, activeCategory, searchKeyword]);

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

  return (
    <ScrollView
      className={styles.page}
      scrollY
      enhanced
      showScrollbar={false}
    >
      <View className="pageContainer">
        <PageHeader
          title="香方库"
          subtitle="传承千年香道文化，珍藏古方今用"
        />

        <View className={styles.headerSection}>
          <View className={styles.searchBar}>
            <Text className={styles.searchIcon}>🔍</Text>
            <Input
              className={styles.searchInput}
              placeholder="搜索香方、香料、功效..."
              placeholderStyle="color: #9C8A7A"
              value={searchKeyword}
              onInput={(e) => setSearchKeyword(e.detail.value)}
              confirmType="search"
            />
          </View>
        </View>

        <View className={styles.categorySection}>
          <ScrollView
            className={styles.categoryScroll}
            scrollX
            enhanced
            showScrollbar={false}
          >
            {formulaCategories.map((category) => {
              const count = category === '全部'
                ? formulas.length
                : formulas.filter(f => f.category === category).length;
              return (
                <View
                  key={category}
                  className={`${styles.categoryItem} ${activeCategory === category ? styles.active : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  <Text className={styles.categoryName}>{category}</Text>
                  <Text className={styles.categoryCount}>{count}方</Text>
                </View>
              );
            })}
          </ScrollView>
        </View>

        <View className={styles.listSection}>
          <View className={styles.listHeader}>
            <Text className={styles.listTitle}>
              {activeCategory === '全部' ? '全部香方' : activeCategory}
            </Text>
            <Text className={styles.listCount}>共 {filteredFormulas.length} 方</Text>
          </View>

          {filteredFormulas.length > 0 ? (
            filteredFormulas.map((formula) => (
              <FormulaCard key={formula.id} formula={formula} />
            ))
          ) : (
            <View className={styles.emptyWrapper}>
              <EmptyState
                title="未找到相关香方"
                description="试试其他关键词或分类吧"
              />
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );
};

export default FormulaPage;
