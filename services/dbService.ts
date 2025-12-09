
import { Product, User, Order } from '../types';
import { PRODUCTS as DEFAULT_PRODUCTS } from '../constants';
import { BroadcastService } from './broadcastService';

const DB_NAME = 'AlBadhushaDB';
const DB_VERSION = 3; // Incremented version

export const STORES = {
  PRODUCTS: 'products',
  USERS: 'users',
  ORDERS: 'orders',
  REVIEWS: 'reviews',
  CART: 'cart'
};

const openDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      
      // Products Store
      if (!db.objectStoreNames.contains(STORES.PRODUCTS)) {
        const productStore = db.createObjectStore(STORES.PRODUCTS, { keyPath: 'id' });
        // Seed default products
        for (const p of DEFAULT_PRODUCTS) {
           productStore.put({ ...p, stock: 50 });
        }
      }

      // Users Store
      if (!db.objectStoreNames.contains(STORES.USERS)) {
        const userStore = db.createObjectStore(STORES.USERS, { keyPath: 'id' });
        userStore.createIndex('email', 'email', { unique: true });
      }

      // Orders Store
      if (!db.objectStoreNames.contains(STORES.ORDERS)) {
        const orderStore = db.createObjectStore(STORES.ORDERS, { keyPath: 'id' });
        orderStore.createIndex('userId', 'userId', { unique: false });
      }

      // Reviews Store
      if (!db.objectStoreNames.contains(STORES.REVIEWS)) {
        const reviewStore = db.createObjectStore(STORES.REVIEWS, { keyPath: 'id' });
        reviewStore.createIndex('productId', 'productId', { unique: false });
      }
      
      // Cart Store
      if (!db.objectStoreNames.contains(STORES.CART)) {
        db.createObjectStore(STORES.CART, { keyPath: 'id' });
      }
    };

    request.onsuccess = (event) => resolve((event.target as IDBOpenDBRequest).result);
    request.onerror = (event) => reject((event.target as IDBOpenDBRequest).error);
  });
};

export const DBService = {
  getAll: async <T>(storeName: string): Promise<T[]> => {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  },

  getById: async <T>(storeName: string, id: string | number): Promise<T | undefined> => {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.get(id);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  },

  add: async <T>(storeName: string, item: T): Promise<T> => {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.put(item);
      request.onsuccess = () => {
        // Notify other tabs
        BroadcastService.notify(storeName);
        resolve(item);
      };
      request.onerror = () => reject(request.error);
    });
  },

  delete: async (storeName: string, id: string | number): Promise<void> => {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.delete(id);
      request.onsuccess = () => {
        // Notify other tabs
        BroadcastService.notify(storeName);
        resolve();
      };
      request.onerror = () => reject(request.error);
    });
  },
  
  getUserOrders: async (userId: string): Promise<Order[]> => {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORES.ORDERS, 'readonly');
      const store = transaction.objectStore(STORES.ORDERS);
      const index = store.index('userId');
      const request = index.getAll(userId);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
};
