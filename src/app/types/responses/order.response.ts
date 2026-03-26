import type { Order, OrderItem } from '../models';

export interface CreateOrderPayload {
  customer_name: string;
  customer_phone: string;
  shipping_address: string;
  note?: string;
  payment_method: string;
  items: {
    variant_id: string;
    quantity: number;
  }[];
}

export interface OrderResponse {
  message: string;
  order: Order;
}

export interface OrdersListResponse {
  message: string;
  data: Order[];
  pagination?: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
}