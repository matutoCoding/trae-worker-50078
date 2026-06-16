import React from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import type { BlendingRecord } from '@/types';
import { getImageUrl, formatDate, formatWeight } from '@/utils';
import StatusBadge from '@/components/StatusBadge';
import styles from './index.module.scss';

interface BlendingCardProps {
  record: BlendingRecord;
  onClick?: () => void;
}

const BlendingCard: React.FC<BlendingCardProps> = ({ record, onClick }) => {
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      Taro.navigateTo({
        url: `/pages/blending-detail/index?id=${record.id}`
      });
    }
  };

  const completedSteps = record.craftSteps.filter(s => s.isCompleted).length;
  const totalSteps = record.craftSteps.length;
  const progress = Math.round((completedSteps / totalSteps) * 100);

  return (
    <View className={styles.card} onClick={handleClick}>
      <Image
        className={styles.image}
        src={getImageUrl(record.imageId, 120, 120)}
        mode="aspectFill"
      />
      <View className={styles.content}>
        <View className={styles.header}>
          <View className={styles.titleRow}>
            <Text className={styles.formulaName}>{record.formulaName}</Text>
            <StatusBadge status={record.status} size="sm" />
          </View>
          <Text className={styles.batchNo}>批次：{record.batchNo}</Text>
        </View>
        <View className={styles.infoRow}>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>制香师</Text>
            <Text className={styles.infoValue}>{record.operator}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>日期</Text>
            <Text className={styles.infoValue}>{formatDate(record.produceDate)}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>产量</Text>
            <Text className={styles.infoValue}>{formatWeight(record.totalWeight, record.unit)}</Text>
          </View>
        </View>
        <View className={styles.progressWrapper}>
          <View className={styles.progressBar}>
            <View
              className={styles.progressFill}
              style={{ width: `${progress}%` }}
            ></View>
          </View>
          <Text className={styles.progressText}>
            工序 {completedSteps}/{totalSteps}（{progress}%）
          </Text>
        </View>
      </View>
    </View>
  );
};

export default BlendingCard;
