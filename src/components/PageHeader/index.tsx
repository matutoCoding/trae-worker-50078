import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, action }) => {
  return (
    <View className={styles.header}>
      <View className={styles.content}>
        <View className={styles.textContainer}>
          <Text className={styles.title}>{title}</Text>
          {subtitle && <Text className={styles.subtitle}>{subtitle}</Text>}
        </View>
        {action && <View className={styles.action}>{action}</View>}
      </View>
      <View className={styles.decoration}></View>
    </View>
  );
};

export default PageHeader;
