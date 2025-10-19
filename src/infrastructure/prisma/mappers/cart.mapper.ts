import { Cart as PrismaCart, CartItem as PrismaCartItem } from '@prisma/client';
import { Cart } from '../../../domain/entities/cart';
import { CartItem } from '../../../domain/entities/cartItem';
import { Id } from '../../../domain/value-objects/id';

type PrismaCartWithItems = PrismaCart & {
  items?: PrismaCartItem[];
};

export class CartMapper {
  static toDomain(prismaCart: PrismaCartWithItems): Cart {
    const cart = Cart.create({
      id: prismaCart.id,
      userId: prismaCart.userId,
    });

    // Add items if included
    if (prismaCart.items) {
      prismaCart.items.forEach((item) => {
        const cartItem = CartItem.create({
          id: item.id,
          productId: item.productId,
          quantity: item.quantity,
        });
        cart.addItem(cartItem);
      });
    }

    return cart;
  }

  static toPersistence(
    cart: Cart,
  ): Omit<PrismaCart, 'createdAt' | 'updatedAt'> {
    return {
      id: cart.id.value,
      userId: cart.userId,
    };
  }

  static toCreateInput(cart: Cart) {
    return {
      id: cart.id.value,
      userId: cart.userId,
    };
  }

  static toUpdateInput(cart: Cart) {
    return {
      userId: cart.userId,
    };
  }
}
