export class AddToCartDto {
  productId: string;
  quantity: number;

  constructor(productId: string, quantity: number) {
    this.productId = productId;
    this.quantity = quantity;
  }
}

export class UpdateCartItemDto {
  productId: string;
  quantity: number;

  constructor(productId: string, quantity: number) {
    this.productId = productId;
    this.quantity = quantity;
  }
}

export class RemoveFromCartDto {
  productId: string;

  constructor(productId: string) {
    this.productId = productId;
  }
}

export class CartItemResponseDto {
  id: string;
  productId: string;
  productName?: string;
  productPrice?: number;
  productCurrency?: string;
  quantity: number;
  subtotal?: number;

  constructor(
    id: string,
    productId: string,
    quantity: number,
    productName?: string,
    productPrice?: number,
    productCurrency?: string,
  ) {
    this.id = id;
    this.productId = productId;
    this.productName = productName;
    this.productPrice = productPrice;
    this.productCurrency = productCurrency;
    this.quantity = quantity;
    this.subtotal = productPrice ? productPrice * quantity : undefined;
  }
}

export class CartResponseDto {
  id: string;
  userId: string;
  items: CartItemResponseDto[];
  totalItems: number;
  totalAmount?: number;
  currency?: string;
  createdAt: string;
  updatedAt: string;

  constructor(
    id: string,
    userId: string,
    items: CartItemResponseDto[],
    createdAt: Date,
    updatedAt: Date,
  ) {
    this.id = id;
    this.userId = userId;
    this.items = items;
    this.totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    this.createdAt = createdAt.toISOString();
    this.updatedAt = updatedAt.toISOString();

    // Calculate total amount if all items have prices
    const itemsWithPrices = items.filter((item) => item.subtotal !== undefined);
    if (itemsWithPrices.length === items.length && items.length > 0) {
      this.totalAmount = itemsWithPrices.reduce(
        (sum, item) => sum + (item.subtotal || 0),
        0,
      );
      this.currency = items[0].productCurrency;
    }
  }
}
