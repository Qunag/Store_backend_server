import { User as PrismaUser } from '@prisma/client';
import { User, Role } from '../../../domain/entities/user';
import { Id } from '../../../domain/value-objects/id';

export class UserMapper {
  static toDomain(prismaUser: PrismaUser): User {
    return User.create({
      id: prismaUser.id,
      username: prismaUser.username,
      email: prismaUser.email,
      passwordHash: prismaUser.password,
      role: prismaUser.role as Role,
    });
  }

  static toPersistence(
    user: User,
  ): Omit<PrismaUser, 'createdAt' | 'updatedAt'> {
    return {
      id: user.id.value,
      username: user.username,
      email: user.email,
      password: user.passwordHash,
      role: user.role,
    };
  }

  static toCreateInput(user: User) {
    return {
      id: user.id.value,
      username: user.username,
      email: user.email,
      password: user.passwordHash,
      role: user.role,
    };
  }

  static toUpdateInput(user: User) {
    return {
      username: user.username,
      email: user.email,
      password: user.passwordHash,
      role: user.role,
    };
  }
}
