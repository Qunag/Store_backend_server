import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma/prisma.service';
import { ICategoryRepository } from '../../../domain/repository/category.irepository';
import { Category } from '../../../domain/entities/category';
import { CategoryMapper } from '../../mappers/category.mapper';

@Injectable()
export class PrismaCategoryRepository implements ICategoryRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Category[]> {
    const prismaCategories = await this.prisma.category.findMany();
    return prismaCategories.map(CategoryMapper.toDomain);
  }

  async findById(id: string): Promise<Category | null> {
    const prismaCategory = await this.prisma.category.findUnique({
      where: { id },
    });
    return prismaCategory ? CategoryMapper.toDomain(prismaCategory) : null;
  }

  async findByName(name: string): Promise<Category | null> {
    const prismaCategory = await this.prisma.category.findUnique({
      where: { name },
    });
    return prismaCategory ? CategoryMapper.toDomain(prismaCategory) : null;
  }

  async create(entity: Category): Promise<Category> {
    const createData = CategoryMapper.toCreateInput(entity);
    const prismaCategory = await this.prisma.category.create({
      data: createData,
    });
    return CategoryMapper.toDomain(prismaCategory);
  }

  async update(id: string, entity: Partial<Category>): Promise<Category> {
    const existing = await this.findById(id);
    if (!existing) {
      throw new Error(`Category with id ${id} not found`);
    }

    const updated = Category.create({
      id: existing.id.value,
      name: (entity as any).name || existing.name,
    });

    const updateData = CategoryMapper.toUpdateInput(updated);
    const prismaCategory = await this.prisma.category.update({
      where: { id },
      data: updateData,
    });
    return CategoryMapper.toDomain(prismaCategory);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.category.delete({
      where: { id },
    });
  }
}
