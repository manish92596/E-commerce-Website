export interface Order {
  id: number;
  totalAmount: number;
  status: OrderStatus;
  paymentId: string;
  razorpayOrderId: string;
  shippingAddress: string;
  createdAt: string;
  items: OrderItem[];
}

export interface OrderItem {
  productId: number;
  productName: string;
  quantity: number;
  price: number;
  imageUrl: string;
}

export interface CreateOrder {
  items: CreateOrderItem[];
  shippingAddress: string;
}

export interface CreateOrderItem {
  productId: number;
  quantity: number;
}

export interface PaymentVerification {
  orderId: number;
  paymentId: string;
  signature: string;
}

export enum OrderStatus {
  Pending = 0,
  Confirmed = 1,
  Processing = 2,
  Shipped = 3,
  Delivered = 4,
  Cancelled = 5
}