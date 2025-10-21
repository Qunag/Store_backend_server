import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma/prisma.service';
import { ICartRepository } from '../../../domain/repository/cart.irepository';
import { Cart } from '../../../domain/entities/cart';
import { CartItem } from '../../../domain/entities/cartItem';
import { CartMapper } from '../../mappers/cart.mapper';

@Injectable()
export class PrismaCartRepository implements ICartRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Cart[]> {
    const prismaCarts = await this.prisma.cart.findMany({
      include: {
        items: true,
      },
    });
    return prismaCarts.map(CartMapper.toDomain);
  }

  async findById(id: string): Promise<Cart | null> {
    const prismaCart = await this.prisma.cart.findUnique({
      where: { id },
      include: {
        items: true,
      },
    });
    return prismaCart ? CartMapper.toDomain(prismaCart) : null;
  }

  async findByUserId(userId: string): Promise<Cart | null> {
    const prismaCart = await this.prisma.cart.findUnique({
      where: { userId },
      include: {
        items: true,
      },
    });
    return prismaCart ? CartMapper.toDomain(prismaCart) : null;
  }

  async clear(userId: string): Promise<void> {
    // Delete all cart items for the user
    await this.prisma.cartItem.deleteMany({
      where: {
        cart: {
          userId: userId,
        },
      },
    });
  }

  async addItem(
    userId: string,
    productId: string,
    quantity: number,
  ): Promise<void> {
    await this.prisma.$transaction(async (tx) => {
      // Find or create cart
      let cart = await tx.cart.findUnique({
        where: { userId },
      });

      if (!cart) {
        cart = await tx.cart.create({
          data: {
            userId: userId,
          },
        });
      }

      // Check if item already exists
      const existingItem = await tx.cartItem.findFirst({
        where: {
          cartId: cart.id,
          productId: productId,
        },
      });

      if (existingItem) {
        // Update quantity
        await tx.cartItem.update({
          where: { id: existingItem.id },
          data: {
            quantity: existingItem.quantity + quantity,
          },
        });
      } else {
        // Create new item
        await tx.cartItem.create({
          data: {
            cartId: cart.id,
            productId: productId,
            quantity: quantity,
          },
        });
      }
    });
  }

  async removeItem(userId: string, productId: string): Promise<void> {
    await this.prisma.cartItem.deleteMany({
      where: {
        cart: {
          userId: userId,
        },
        productId: productId,
      },
    });
  }

  async create(entity: Cart): Promise<Cart> {
    const createData = CartMapper.toCreateInput(entity);

    const result = await this.prisma.$transaction(async (tx) => {
      // Create the cart first
      const prismaCart = await tx.cart.create({
        data: createData,
      });

      // Create cart items if any
      const cartItems = entity.items();
      if (cartItems && cartItems.length > 0) {
        await tx.cartItem.createMany({
          data: cartItems.map((item) => ({
            id: item.id.value,
            cartId: prismaCart.id,
            productId: item.productId,
            quantity: item.quantity,
          })),
        });
      }

      // Return the complete cart with items
      return await tx.cart.findUnique({
        where: { id: prismaCart.id },
        include: { items: true },
      });
    });

    return CartMapper.toDomain(result!);
  }

  async update(id: string, entity: Partial<Cart>): Promise<Cart> {
    const existing = await this.findById(id);
    if (!existing) {
      throw new Error(`Cart with id ${id} not found`);
    }

    const updated = Cart.create({
      id: existing.id.value,
      userId: (entity as any).userId || existing.userId,
    });

    const updateData = CartMapper.toUpdateInput(updated);
    const prismaCart = await this.prisma.cart.update({
      where: { id },
      data: updateData,
      include: {
        items: true,
      },
    });
    return CartMapper.toDomain(prismaCart);
  }

  async delete(id: string): Promise<void> {
    // Items will be cascade deleted due to onDelete: Cascade in schema
    await this.prisma.cart.delete({
      where: { id },
    });
  }
}
