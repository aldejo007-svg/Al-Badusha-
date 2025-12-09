
import { Product } from '../types';
import { DBService, STORES } from './dbService';

export const ProductService = {
  getAll: async (): Promise<Product[]> => {
    return await DBService.getAll<Product>(STORES.PRODUCTS);
  },

  save: async (product: Product): Promise<Product[]> => {
    if (product.id === 0) {
      const all = await ProductService.getAll();
      const newId = all.length > 0 ? Math.max(...all.map(p => p.id)) + 1 : 1;
      product.id = newId;
    }
    // Ensure stock exists
    if (product.stock === undefined) product.stock = 50;
    
    await DBService.add(STORES.PRODUCTS, product);
    return await ProductService.getAll();
  },

  delete: async (id: number): Promise<Product[]> => {
    await DBService.delete(STORES.PRODUCTS, id);
    return await ProductService.getAll();
  },

  reset: async (): Promise<Product[]> => {
    // This function is less relevant with the new robust DBService, 
    // but we can implement a clear if needed. For now, we rely on the manual delete.
    return await ProductService.getAll();
  }
};
