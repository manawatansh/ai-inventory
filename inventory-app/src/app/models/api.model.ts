export interface DashboardStats {
  totalOrders: number;
  pendingOrders: number;
  totalBulkInquiries: number;
  totalCustomers: number;
}

export interface OrderApiResponse {
  id: number;
  name?: string;
  customerName?: string;
  email: string;
  phone: string;
  productName?: string;
  productId?: string;
  quantity: number;
  message?: string;
  status: string;
  createdAt: string;
}

export interface BulkInquiryApiResponse {
  id: number;
  company?: string;
  companyName?: string;
  contactName?: string;
  contactPerson?: string;
  email: string;
  phone: string;
  productInterest: string;
  quantity?: string;
  estimatedQuantity?: string;
  message?: string;
  status?: string;
  createdAt: string;
}

export interface CustomerApiResponse {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  lastOrderDate: string;
}
