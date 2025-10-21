import { Cart } from '../entities/cart';
import { IBaseRepository } from './base.irepository';

export interface ICartRepository extends IBaseRepository<Cart> {
  findByUserId(userId: string): Promise<Cart | null>;
  clear(userId: string): Promise<void>;
  addItem(userId: string, productId: string, quantity: number): Promise<void>;
  removeItem(userId: string, productId: string): Promise<void>;
}
