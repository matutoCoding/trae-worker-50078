import React from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import type { Order } from '@/types';
import { formatDate, formatPrice } from '@/utils';
import StatusBadge from '@/components/StatusBadge';
import styles from './index.module.scss';

interface OrderCardProps {
  order: Order;
  onClick?: () => void;
}

const OrderCard: React.FC<OrderCardProps> = ({ order, onClick }) => {
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      Taro.navigateTo({
        url: `/pages/order-detail/index?id=${order.id}`
      });
    }
  };

  const completedSteps = order.progress.filter(p => p.status === 'completed').length;
  const totalSteps = order.progress.length;

  return (
    <View className={styles.card} onClick={handleClick}>
      <View className={styles.header}>
        <View className={styles.orderNoRow}>
          <Text className={styles.orderNo}>{order.orderNo}</Text>
          <StatusBadge status={order.status} size="sm" />
        </View>
        <Text className={styles.createTime}>{order.createTime}</Text>
      </View>
      <View className={styles.content}>
        <View className={styles.customerInfo}>
          <Text className={styles.customerName}>{order.customerName}</Text>
          <Text className={styles.customerPhone}>{order.customerPhone}</Text>
        </View>
        <View className={styles.orderInfo}>
          <Text className={styles.productName}>
            {order.formulaName || '定制香品'}
            {order.type === 'custom' && <Text className={styles.customTag}>定制</Text>}
          </Text>
          <View className={styles.quantityRow}>
            <Text className={styles.quantity}>数量：{order.quantity}{order.unit}</Text>
            <Text className={styles.price}>{formatPrice(order.price)}</Text>
          </View>
        </View>
        <View className={styles.progressWrapper}>
          <View className={styles.progressDots}>
            {order.progress.map((step, index) => (
              <View key={step.step} className={styles.dotContainer}>
                <View
                  className={classnames(
                    styles.dot,
                    step.status === 'completed' && styles.dotCompleted,
                    step.status === 'processing' && styles.dotProcessing
                  )}
                ></View>
                {index < totalSteps - 1 && (
                  <View
                    className={classnames(
                      styles.line,
                      index < completedSteps && styles.lineCompleted
                    )}
                  ></View>
                )}
              </View>
            ))}
          </View>
          <Text className={styles.progressText}>
            进度 {completedSteps}/{totalSteps}
          </Text>
        </View>
        <View className={styles.paymentRow}>
          <Text className={styles.paymentLabel}>已付</Text>
          <Text className={styles.paidAmount}>{formatPrice(order.paidAmount)}</Text>
          <Text className={styles.unpaidAmount}>
            待付 {formatPrice(order.price - order.paidAmount)}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default OrderCard;
