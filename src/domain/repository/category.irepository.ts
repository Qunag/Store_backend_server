import { Category } from '../entities/category';
import { IBaseRepository } from './base.irepository';

export interface ICategoryRepository extends IBaseRepository<Category> {
  findByName(name: string): Promise<Category | null>;
}
