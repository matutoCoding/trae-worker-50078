import React from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import type { Formula } from '@/types';
import { getImageUrl } from '@/utils';
import { useAppStore } from '@/store/useAppStore';
import styles from './index.module.scss';

interface FormulaCardProps {
  formula: Formula;
  onClick?: () => void;
}

const FormulaCard: React.FC<FormulaCardProps> = ({ formula, onClick }) => {
  const toggleFavorite = useAppStore((state) => state.toggleFavorite);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(formula.id);
  };

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      Taro.navigateTo({
        url: `/pages/formula-detail/index?id=${formula.id}`
      });
    }
  };

  return (
    <View className={styles.card} onClick={handleClick}>
      <View className={styles.imageWrapper}>
        <Image
          className={styles.image}
          src={getImageUrl(formula.imageId, 200, 200)}
          mode="aspectFill"
        />
        <View
          className={classnames(styles.favorite, formula.isFavorite && styles.active)}
          onClick={handleFavoriteClick}
        >
          <Text className={styles.favoriteIcon}>{formula.isFavorite ? '♥' : '♡'}</Text>
        </View>
      </View>
      <View className={styles.content}>
        <View className={styles.header}>
          <Text className={styles.name}>{formula.name}</Text>
          <View className={styles.categoryTag}>
            <Text className={styles.categoryText}>{formula.category}</Text>
          </View>
        </View>
        <Text className={styles.description}>
          {formula.description}
        </Text>
        <View className={styles.footer}>
          <View className={styles.ingredientCount}>
            <Text className={styles.countText}>
              {formula.ingredients.length}味香料
            </Text>
          </View>
          <Text className={styles.origin}>{formula.origin}</Text>
        </View>
      </View>
    </View>
  );
};

export default FormulaCard;
