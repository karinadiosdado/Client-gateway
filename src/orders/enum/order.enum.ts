export enum OrderStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
  PAID = 'PAID',
}

export const OrderStatusList = [
  OrderStatus.PENDING,
  OrderStatus.PROCESSING,
  OrderStatus.DELIVERED,
  OrderStatus.CANCELLED,
  OrderStatus.PAID,
];
