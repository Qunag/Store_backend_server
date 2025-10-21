import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma/prisma.service';
import { IUserRepository } from '../../../domain/repository/user.irepository';
import { User } from '../../../domain/entities/user';
import { UserMapper } from '../../mappers/user.mapper';

@Injectable()
export class PrismaUserRepository implements IUserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<User[]> {
    const prismaUsers = await this.prisma.user.findMany();
    return prismaUsers.map(UserMapper.toDomain);
  }

  async findById(id: string): Promise<User | null> {
    const prismaUser = await this.prisma.user.findUnique({
      where: { id },
    });
    return prismaUser ? UserMapper.toDomain(prismaUser) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const prismaUser = await this.prisma.user.findUnique({
      where: { email },
    });
    return prismaUser ? UserMapper.toDomain(prismaUser) : null;
  }

  async existsByEmail(email: string): Promise<boolean> {
    const count = await this.prisma.user.count({
      where: { email },
    });
    return count > 0;
  }

  async create(entity: User): Promise<User> {
    const createData = UserMapper.toCreateInput(entity);
    const prismaUser = await this.prisma.user.create({
      data: createData,
    });
    return UserMapper.toDomain(prismaUser);
  }

  async update(id: string, entity: Partial<User>): Promise<User> {
    // For partial updates, we need to handle this carefully
    // Since we're dealing with domain entities, let's first get the current entity
    const existing = await this.findById(id);
    if (!existing) {
      throw new Error(`User with id ${id} not found`);
    }

    // Create updated entity with merged data
    const updated = User.create({
      id: existing.id.value,
      email: (entity as any).email || existing.email,
      username: (entity as any).username || existing.username,
      passwordHash: (entity as any).passwordHash || existing.passwordHash,
      role: (entity as any).role || existing.role,
    });

    const updateData = UserMapper.toUpdateInput(updated);
    const prismaUser = await this.prisma.user.update({
      where: { id },
      data: updateData,
    });
    return UserMapper.toDomain(prismaUser);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.user.delete({
      where: { id },
    });
  }
}
