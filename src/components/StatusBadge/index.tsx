import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import { getStatusText, getStatusColor } from '@/utils';
import styles from './index.module.scss';

interface StatusBadgeProps {
  status: string;
  text?: string;
  size?: 'sm' | 'md';
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, text, size = 'md' }) => {
  const displayText = text || getStatusText(status);
  const color = getStatusColor(status);

  return (
    <View
      className={classnames(styles.badge, styles[size])}
      style={{ backgroundColor: `${color}15`, color }}
    >
      <Text className={styles.dot} style={{ backgroundColor: color }}></Text>
      <Text className={styles.text}>{displayText}</Text>
    </View>
  );
};

export default StatusBadge;
