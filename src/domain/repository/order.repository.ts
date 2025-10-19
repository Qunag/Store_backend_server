import { Order } from '../entities/order';
import { IBaseRepository } from './base.repository';

export interface IOrderRepository extends IBaseRepository<Order> {
  findByUserId(userId: string): Promise<Order[]>;
  findWithItems(orderId: string): Promise<Order | null>;
  updateStatus(orderId: string, status: string): Promise<void>;
}
