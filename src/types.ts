export type ScreenType = 
  | 'home' 
  | 'menu' 
  | 'cart' 
  | 'confirm' 
  | 'token' 
  | 'tracking' 
  | 'ready' 
  | 'pickup_success'
  | 'my_orders';

export type ViewRole = 'student' | 'vendor' | 'showcase';

export type CategoryType = 'All' | 'Snacks' | 'Meals' | 'Beverages';

export type PaymentMethod = 'upi' | 'campus_wallet' | 'cash';

export type OrderStatus = 
  | 'placed' 
  | 'accepted' 
  | 'preparing' 
  | 'almost_ready' 
  | 'ready' 
  | 'completed' 
  | 'rejected';

export interface MenuItem {
  id: string;
  name: string;
  category: 'Snacks' | 'Meals' | 'Beverages';
  price: number;
  image: string;
  description: string;
  prepTime: string;
  isVeg: boolean;
  available: boolean;
  rating?: number;
  tags?: string[];
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  token: string;
  studentName: string;
  rollNumber: string;
  items: CartItem[];
  subtotal: number;
  platformFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: 'paid' | 'pay_at_counter';
  status: OrderStatus;
  placedTime: string;
  updatedTime: string;
  estimatedMinutes: string;
  counter: string;
  rejectionReason?: string;
  feedback?: {
    rating: number;
    comment: string;
    tags: string[];
    date: string;
  };
}
