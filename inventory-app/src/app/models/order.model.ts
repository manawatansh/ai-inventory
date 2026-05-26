export type OrderStatus = 'pending' | 'contacted' | 'completed' | 'cancelled';

export interface OrderRequest {
  name: string;
  email: string;
  phone: string;
  quantity: number;
  message?: string;
  productId?: string;
  productName?: string;
}

export interface OrderRecord extends OrderRequest {
  id: string;
  status: OrderStatus;
  createdAt: string;
}

export interface CustomerRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  lastOrderDate: string;
}
