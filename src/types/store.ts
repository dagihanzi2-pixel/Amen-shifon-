export type ProductCategory = 'all' | 'perfume' | 'evening' | 'casual' | 'floral';

export type NonAllCategory = Exclude<ProductCategory, 'all'>;

export interface Product {
  id: number;
  name: string;
  category: NonAllCategory;
  categoryName: string;
  price: number;
  image: string;
  badge?: string;
}

export interface CartItem extends Product {
  size: string;
  qty: number;
}

export type PaymentMethodId = 'telebirr' | 'cbe' | 'boa' | 'dashen';

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: string;
  txId: string;
  total: number;
  items: string;
  status: 'አዲስ ትዕዛዝ' | 'ተረጋግጧል';
  date: string;
}

export interface CustomerUser {
  name: string;
  email: string;
}
