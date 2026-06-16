import React from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import type { Material } from '@/types';
import { getImageUrl, getStockStatus, formatPrice } from '@/utils';
import StatusBadge from '@/components/StatusBadge';
import styles from './index.module.scss';

interface MaterialCardProps {
  material: Material;
  onClick?: () => void;
}

const MaterialCard: React.FC<MaterialCardProps> = ({ material, onClick }) => {
  const stockStatus = getStockStatus(material.stock, material.minStock);

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      Taro.navigateTo({
        url: `/pages/material-detail/index?id=${material.id}`
      });
    }
  };

  return (
    <View className={styles.card} onClick={handleClick}>
      <Image
        className={styles.image}
        src={getImageUrl(material.imageId, 120, 120)}
        mode="aspectFill"
      />
      <View className={styles.content}>
        <View className={styles.header}>
          <Text className={styles.name}>{material.name}</Text>
          <StatusBadge
            status={stockStatus.status}
            text={stockStatus.text}
            size="sm"
          />
        </View>
        <View className={styles.infoRow}>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>库存</Text>
            <Text className={classnames(styles.infoValue, stockStatus.status !== 'ok' && styles.warning)}>
              {material.stock}{material.unit}
            </Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>产地</Text>
            <Text className={styles.infoValue}>{material.origin}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>单价</Text>
            <Text className={styles.priceValue}>{formatPrice(material.price)}/{material.unit}</Text>
          </View>
        </View>
        <View className={styles.categoryRow}>
          <View className={styles.categoryTag}>
            <Text className={styles.categoryText}>{material.category}</Text>
          </View>
          <Text className={styles.quality}>等级：{material.quality}</Text>
        </View>
      </View>
    </View>
  );
};

export default MaterialCard;
