export interface User {
  _id: string;
  username: string;
  email: string;
  phone: string;
  role: 'user' | 'admin';
  image?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  size: 'S' | 'M' | 'L' | 'XL' | 'XXL' | '3XL';
  quantity: number;
  price: number;
}

export interface Order {
  _id: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: {
    street: string;
    district: string;
    province: string;
    postalCode: string;
  };
  items: OrderItem[];
  totalPrice: number;
  shippingCost: number;
  grandTotal: number;
  status: 'pending' | 'confirmed' | 'paid' | 'shipped' | 'completed' | 'cancelled';
  paymentSlip?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface RegisterData {
  username: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface OrderFormData {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: {
    street: string;
    district: string;
    province: string;
    postalCode: string;
  };
  items: OrderItem[];
  notes?: string;
}

export const SHIRT_PRICE = 250; // ราคาต่อชิ้นของเสื้อยืด
export const SIZES = ['S', 'M', 'L', 'XL', 'XXL', '3XL'] as const;

export const ORDER_STATUS = {
  pending: 'รอดำเนินการ',
  confirmed: 'ยืนยันคำสั่งซื้อ',
  paid: 'ชำระเงินแล้ว',
  shipped: 'จัดส่งแล้ว',
  completed: 'เสร็จสิ้น',
  cancelled: 'ยกเลิก',
} as const;