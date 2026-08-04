import type { Order, Reservation, Coupon, Review } from '@/types';

export const orders: Order[] = [
  { id: 'ORD-1042', customerName: 'Ananya Rao', items: [{ menuItemId: 'c1', name: 'Signature Pour-Over', price: 220, quantity: 2 }, { menuItemId: 'd1', name: 'Basque Cheesecake', price: 260, quantity: 1 }], total: 700, status: 'preparing', placedAt: '2026-08-02T09:14:00', type: 'pickup' },
  { id: 'ORD-1041', customerName: 'Kiran Mehta', items: [{ menuItemId: 'cb1', name: 'Nitro Cold Brew', price: 240, quantity: 1 }], total: 240, status: 'out-for-delivery', placedAt: '2026-08-02T08:58:00', type: 'delivery' },
  { id: 'ORD-1040', customerName: 'Rohan Verma', items: [{ menuItemId: 'pz1', name: 'Wood-Fired Margherita', price: 340, quantity: 1 }, { menuItemId: 't2', name: 'Masala Chai', price: 130, quantity: 2 }], total: 600, status: 'delivered', placedAt: '2026-08-01T19:20:00', type: 'delivery' },
  { id: 'ORD-1039', customerName: 'Divya Shetty', items: [{ menuItemId: 'b1', name: 'Sourdough Eggs Benedict', price: 320, quantity: 1 }], total: 320, status: 'delivered', placedAt: '2026-08-01T10:05:00', type: 'pickup' },
  { id: 'ORD-1038', customerName: 'Sara Fernandes', items: [{ menuItemId: 'p1', name: 'Truffle Mushroom Tagliatelle', price: 380, quantity: 1 }], total: 380, status: 'cancelled', placedAt: '2026-07-31T20:40:00', type: 'delivery' },
];

export const reservations: Reservation[] = [
  { id: 'RES-501', name: 'Vikram Das', date: '2026-08-03', time: '19:30', guests: 4, request: 'Window table if possible', status: 'confirmed' },
  { id: 'RES-502', name: 'Meera Iyer', date: '2026-08-03', time: '12:00', guests: 2, status: 'confirmed' },
  { id: 'RES-503', name: 'Arjun Nair', date: '2026-08-04', time: '20:00', guests: 6, request: 'Birthday, small cake ok?', status: 'pending' },
  { id: 'RES-504', name: 'Priya Kulkarni', date: '2026-08-05', time: '18:00', guests: 3, status: 'confirmed' },
];

export const coupons: Coupon[] = [
  { id: 'CP1', code: 'NEIGHBOUR10', description: '10% off your first order', discountPercent: 10, active: true, usedCount: 842 },
  { id: 'CP2', code: 'MONSOON20', description: 'Monsoon special, 20% off pasta & pizza', discountPercent: 20, active: true, usedCount: 316 },
  { id: 'CP3', code: 'WEEKEND15', description: '15% off weekend brunch', discountPercent: 15, active: false, usedCount: 1204 },
];

export const reviews: Review[] = [
  { id: 'RV1', name: 'Ananya Rao', rating: 5, comment: 'Best flat white in the city, hands down.', date: '2026-07-30', itemName: 'Flat White' },
  { id: 'RV2', name: 'Kiran Mehta', rating: 5, comment: 'The nitro cold brew is dangerously good.', date: '2026-07-29', itemName: 'Nitro Cold Brew' },
  { id: 'RV3', name: 'Rohan Verma', rating: 4, comment: 'Pizza crust could be a touch crispier, but loved the toppings.', date: '2026-07-27', itemName: 'Wood-Fired Margherita' },
];

export const revenueSeries = [
  { month: 'Mar', revenue: 412000, orders: 2840 },
  { month: 'Apr', revenue: 458000, orders: 3010 },
  { month: 'May', revenue: 501000, orders: 3280 },
  { month: 'Jun', revenue: 486000, orders: 3190 },
  { month: 'Jul', revenue: 542000, orders: 3460 },
  { month: 'Aug', revenue: 573000, orders: 3610 },
];

export const popularItemsSeries = [
  { name: 'Pour-Over', orders: 1240 },
  { name: 'Nitro Cold Brew', orders: 1080 },
  { name: 'Butter Chicken Bowl', orders: 940 },
  { name: 'Margherita', orders: 860 },
  { name: 'Cheesecake', orders: 790 },
];

export const customerGrowthSeries = [
  { month: 'Mar', customers: 6800 },
  { month: 'Apr', customers: 7400 },
  { month: 'May', customers: 8100 },
  { month: 'Jun', customers: 8650 },
  { month: 'Jul', customers: 9300 },
  { month: 'Aug', customers: 10100 },
];
