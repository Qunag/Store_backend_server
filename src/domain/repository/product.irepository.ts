import { Product } from '../entities/product';
import { IBaseRepository } from './base.irepository';

export interface IProductRepository extends IBaseRepository<Product> {
  findByCategoryId(categoryId: string): Promise<Product[]>;
  searchByName(keyword: string): Promise<Product[]>;
  updateStock(productId: string, delta: number): Promise<void>;
}
