
import { Order, CartItem, Address, User } from '../types';
import { DBService, STORES } from './dbService';

export const OrderService = {
  createOrder: async (user: User, items: CartItem[], address: Address, paymentMethod: 'cod' | 'card'): Promise<Order> => {
    const order: Order = {
      id: `ORD-${Date.now()}`,
      userId: user.id,
      userName: user.name,
      date: new Date().toISOString(),
      status: 'pending',
      total: items.reduce((sum, item) => sum + (item.price * item.quantity), 0),
      items: items.map(item => ({
        productId: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image
      })),
      address,
      paymentMethod
    };

    await DBService.add(STORES.ORDERS, order);
    return order;
  },

  getAllOrders: async (): Promise<Order[]> => {
    const orders = await DBService.getAll<Order>(STORES.ORDERS);
    // Sort by date desc
    return orders.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  },

  updateStatus: async (orderId: string, status: Order['status']): Promise<Order[]> => {
    const order = await DBService.getById<Order>(STORES.ORDERS, orderId);
    if (order) {
      order.status = status;
      await DBService.add(STORES.ORDERS, order);
    }
    return OrderService.getAllOrders();
  }
};
