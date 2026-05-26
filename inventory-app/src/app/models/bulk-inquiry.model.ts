export interface BulkInquiry {
  id: string;
  company: string;
  contactName: string;
  email: string;
  phone: string;
  productInterest: string;
  quantity: string;
  message: string;
  status: 'pending' | 'contacted';
  createdAt: string;
}

export interface BulkInquiryRequest {
  company: string;
  contactName: string;
  email: string;
  phone: string;
  productInterest: string;
  quantity: string;
  message: string;
}
