import { Category as PrismaCategory } from '@prisma/client';
import { Category } from '../../../domain/entities/category';
import { Id } from '../../../domain/value-objects/id';

export class CategoryMapper {
  static toDomain(prismaCategory: PrismaCategory): Category {
    return Category.create({
      id: prismaCategory.id,
      name: prismaCategory.name,
    });
  }

  static toPersistence(
    category: Category,
  ): Omit<PrismaCategory, 'createdAt' | 'updatedAt'> {
    return {
      id: category.id.value,
      name: category.name,
    };
  }

  static toCreateInput(category: Category) {
    return {
      id: category.id.value,
      name: category.name,
    };
  }

  static toUpdateInput(category: Category) {
    return {
      name: category.name,
    };
  }
}
