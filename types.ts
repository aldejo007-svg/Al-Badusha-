
export enum Category {
  ALL = 'All',
  AGARBATHI = 'Agarbathi',
  DIGITAL_COUNTER = 'Digital Counter',
  CLOCK = 'Clock',
  PERFUME_OIL = 'Perfume Oil',
  PHOTO_FRAMES = 'Photo Frames',
  OTHERS = 'Others'
}

export interface Product {
  id: number;
  name: string;
  price: number;
  category: Category;
  description: string;
  image: string;
  rating: number;
  stock: number; // Added stock tracking
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: 'customer' | 'admin';
  joinedDate: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
}

export interface OrderItem {
  productId: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  date: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  total: number;
  items: OrderItem[];
  address: Address;
  paymentMethod: 'cod' | 'card';
}
