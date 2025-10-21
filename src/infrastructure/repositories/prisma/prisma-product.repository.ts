import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma/prisma.service';
import { IProductRepository } from '../../../domain/repository/product.irepository';
import { Product } from '../../../domain/entities/product';
import { ProductMapper } from '../../mappers/product.mapper';

@Injectable()
export class PrismaProductRepository implements IProductRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Product[]> {
    const prismaProducts = await this.prisma.product.findMany();
    return prismaProducts.map(ProductMapper.toDomain);
  }

  async findById(id: string): Promise<Product | null> {
    const prismaProduct = await this.prisma.product.findUnique({
      where: { id },
    });
    return prismaProduct ? ProductMapper.toDomain(prismaProduct) : null;
  }

  async findByCategoryId(categoryId: string): Promise<Product[]> {
    const prismaProducts = await this.prisma.product.findMany({
      where: { categoryId },
    });
    return prismaProducts.map(ProductMapper.toDomain);
  }

  async searchByName(keyword: string): Promise<Product[]> {
    const prismaProducts = await this.prisma.product.findMany({
      where: {
        name: {
          contains: keyword,
        },
      },
    });
    return prismaProducts.map(ProductMapper.toDomain);
  }

  async updateStock(productId: string, delta: number): Promise<void> {
    await this.prisma.product.update({
      where: { id: productId },
      data: {
        stock: {
          increment: delta,
        },
      },
    });
  }

  async create(entity: Product): Promise<Product> {
    const createData = ProductMapper.toCreateInput(entity);
    const prismaProduct = await this.prisma.product.create({
      data: createData,
    });
    return ProductMapper.toDomain(prismaProduct);
  }

  async update(id: string, entity: Partial<Product>): Promise<Product> {
    const existing = await this.findById(id);
    if (!existing) {
      throw new Error(`Product with id ${id} not found`);
    }

    const updated = Product.create({
      id: existing.id.value,
      name: (entity as any).name || existing.name,
      description: (entity as any).description || existing.description,
      price: (entity as any).price || existing.price,
      stock:
        (entity as any).stock !== undefined
          ? (entity as any).stock
          : existing.stock,
      categoryId: (entity as any).categoryId || existing.categoryId,
    });

    const updateData = ProductMapper.toUpdateInput(updated);
    const prismaProduct = await this.prisma.product.update({
      where: { id },
      data: updateData,
    });
    return ProductMapper.toDomain(prismaProduct);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.product.delete({
      where: { id },
    });
  }
}
