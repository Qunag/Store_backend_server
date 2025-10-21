import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma/prisma.service';
import { IOrderRepository } from '../../../domain/repository/order.irepository';
import { Order } from '../../../domain/entities/order';
import { OrderMapper } from '../../mappers/order.mapper';

@Injectable()
export class PrismaOrderRepository implements IOrderRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Order[]> {
    const prismaOrders = await this.prisma.order.findMany({
      include: {
        items: true,
      },
    });
    return prismaOrders.map(OrderMapper.toDomain);
  }

  async findById(id: string): Promise<Order | null> {
    const prismaOrder = await this.prisma.order.findUnique({
      where: { id },
      include: {
        items: true,
      },
    });
    return prismaOrder ? OrderMapper.toDomain(prismaOrder) : null;
  }

  async findByUserId(userId: string): Promise<Order[]> {
    const prismaOrders = await this.prisma.order.findMany({
      where: { userId },
      include: {
        items: true,
      },
    });
    return prismaOrders.map(OrderMapper.toDomain);
  }

  async findWithItems(orderId: string): Promise<Order | null> {
    const prismaOrder = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: {
        items: true,
      },
    });
    return prismaOrder ? OrderMapper.toDomain(prismaOrder) : null;
  }

  async updateStatus(orderId: string, status: string): Promise<void> {
    await this.prisma.order.update({
      where: { id: orderId },
      data: { status },
    });
  }

  async create(entity: Order): Promise<Order> {
    const createData = OrderMapper.toCreateInput(entity);

    // Create order with items in a transaction
    const result = await this.prisma.$transaction(async (tx) => {
      // Create the order first
      const prismaOrder = await tx.order.create({
        data: createData,
      });

      // Create order items if any
      const orderItems = entity.items();
      if (orderItems && orderItems.length > 0) {
        await tx.orderItem.createMany({
          data: orderItems.map((item) => ({
            id: item.id.value,
            orderId: prismaOrder.id,
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice.amount,
            currency: item.unitPrice.currency,
          })),
        });
      }

      // Return the complete order with items
      return await tx.order.findUnique({
        where: { id: prismaOrder.id },
        include: { items: true },
      });
    });

    return OrderMapper.toDomain(result!);
  }

  async update(id: string, entity: Partial<Order>): Promise<Order> {
    const existing = await this.findById(id);
    if (!existing) {
      throw new Error(`Order with id ${id} not found`);
    }

    const updated = Order.create({
      id: existing.id.value,
      userId: (entity as any).userId || existing.userId,
    });

    // Set status if provided
    if ((entity as any).status) {
      updated.markAs((entity as any).status);
    }

    const updateData = OrderMapper.toUpdateInput(updated);
    const prismaOrder = await this.prisma.order.update({
      where: { id },
      data: updateData,
      include: {
        items: true,
      },
    });
    return OrderMapper.toDomain(prismaOrder);
  }

  async delete(id: string): Promise<void> {
    // Items will be cascade deleted due to onDelete: Cascade in schema
    await this.prisma.order.delete({
      where: { id },
    });
  }
}
