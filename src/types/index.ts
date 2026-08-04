export type MenuCategoryId =
  | 'coffee'
  | 'cold-brew'
  | 'tea'
  | 'desserts'
  | 'breakfast'
  | 'lunch'
  | 'sandwiches'
  | 'pasta'
  | 'pizza';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  price: number;
  description: string;
  image: string;
  tags: ('bestseller' | 'new' | 'vegan' | 'spicy' | 'house-special')[];
  rating: number;
  calories?: number;
}

export interface GalleryImage {
  id: string;
  src: string;
  caption: string;
  span: 'tall' | 'wide' | 'normal';
  likes: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatarSeed: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatarSeed: string;
}

export type OrderStatus = 'placed' | 'preparing' | 'out-for-delivery' | 'delivered' | 'cancelled';

export interface OrderItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  placedAt: string;
  type: 'delivery' | 'pickup';
}

export interface Reservation {
  id: string;
  name: string;
  date: string;
  time: string;
  guests: number;
  request?: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}

export interface Coupon {
  id: string;
  code: string;
  description: string;
  discountPercent: number;
  active: boolean;
  usedCount: number;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  itemName?: string;
}
