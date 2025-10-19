import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    super({
      log: ['query', 'info', 'warn', 'error'],
    });
  }

  async onModuleInit() {
    await this.$connect();
    console.log('Connected to SQL Server');
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }

  async cleanDatabase() {
    // Clean database in correct order to avoid foreign key constraints
    await this.cartItem.deleteMany();
    await this.orderItem.deleteMany();
    await this.cart.deleteMany();
    await this.order.deleteMany();
    await this.product.deleteMany();
    await this.category.deleteMany();
    await this.user.deleteMany();
  }

  async resetDatabase() {
    await this.cleanDatabase();
    // Could add seeding logic here if needed
  }
}
