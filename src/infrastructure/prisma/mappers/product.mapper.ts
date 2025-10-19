import { Product as PrismaProduct } from '@prisma/client';
import { Product } from '../../../domain/entities/product';
import { Money } from '../../../domain/value-objects/money';
import { Id } from '../../../domain/value-objects/id';

export class ProductMapper {
  static toDomain(prismaProduct: PrismaProduct): Product {
    return Product.create({
      id: prismaProduct.id,
      name: prismaProduct.name,
      description: prismaProduct.description,
      price: Money.of(prismaProduct.price, 'USD'), // Default currency for now
      stock: prismaProduct.stock,
      categoryId: prismaProduct.categoryId,
    });
  }

  static toPersistence(
    product: Product,
  ): Omit<PrismaProduct, 'createdAt' | 'updatedAt'> {
    return {
      id: product.id.value,
      name: product.name,
      description: product.description,
      price: product.price.amount,
      currency: product.price.currency,
      stock: product.stock,
      categoryId: product.categoryId,
    };
  }

  static toCreateInput(product: Product) {
    return {
      id: product.id.value,
      name: product.name,
      description: product.description,
      price: product.price.amount,
      stock: product.stock,
      categoryId: product.categoryId,
    };
  }

  static toUpdateInput(product: Product) {
    return {
      name: product.name,
      description: product.description,
      price: product.price.amount,
      stock: product.stock,
      categoryId: product.categoryId,
    };
  }
}
