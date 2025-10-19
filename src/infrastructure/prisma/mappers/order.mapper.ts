import {
  Order as PrismaOrder,
  OrderItem as PrismaOrderItem,
} from '@prisma/client';
import { Order, OrderStatus } from '../../../domain/entities/order';
import { OrderItem } from '../../../domain/entities/orderItem';
import { Money } from '../../../domain/value-objects/money';
import { Id } from '../../../domain/value-objects/id';

type PrismaOrderWithItems = PrismaOrder & {
  items?: PrismaOrderItem[];
};

export class OrderMapper {
  static toDomain(prismaOrder: PrismaOrderWithItems): Order {
    const order = Order.create({
      id: prismaOrder.id,
      userId: prismaOrder.userId,
    });

    // Set status
    order.markAs(prismaOrder.status as OrderStatus);

    // Add items if included
    if (prismaOrder.items) {
      prismaOrder.items.forEach((item) => {
        const orderItem = OrderItem.create({
          id: item.id,
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: Money.of(item.unitPrice, item.currency),
        });
        order.addItem(orderItem);
      });
    }

    return order;
  }

  static toPersistence(order: Order): Omit<PrismaOrder, 'createdAt'> {
    return {
      id: order.id.value,
      userId: order.userId,
      status: order.status,
    };
  }

  static toCreateInput(order: Order) {
    return {
      id: order.id.value,
      userId: order.userId,
      status: order.status,
    };
  }

  static toUpdateInput(order: Order) {
    return {
      status: order.status,
    };
  }
}
