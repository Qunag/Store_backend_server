export class CreateOrderItemDto {
  productId: string;
  quantity: number;
  unitPrice: number;
  currency: string;

  constructor(
    productId: string,
    quantity: number,
    unitPrice: number,
    currency: string,
  ) {
    this.productId = productId;
    this.quantity = quantity;
    this.unitPrice = unitPrice;
    this.currency = currency;
  }
}

export class CreateOrderDto {
  userId: string;
  items: CreateOrderItemDto[];

  constructor(userId: string, items: CreateOrderItemDto[]) {
    this.userId = userId;
    this.items = items;
  }
}

export class UpdateOrderStatusDto {
  status: 'pending' | 'paid' | 'shipped' | 'canceled' | 'completed';

  constructor(
    status: 'pending' | 'paid' | 'shipped' | 'canceled' | 'completed',
  ) {
    this.status = status;
  }
}

export class OrderItemResponseDto {
  id: string;
  productId: string;
  productName?: string;
  quantity: number;
  unitPrice: number;
  currency: string;
  total: number;

  constructor(
    id: string,
    productId: string,
    quantity: number,
    unitPrice: number,
    currency: string,
    productName?: string,
  ) {
    this.id = id;
    this.productId = productId;
    this.productName = productName;
    this.quantity = quantity;
    this.unitPrice = unitPrice;
    this.currency = currency;
    this.total = quantity * unitPrice;
  }
}

export class OrderResponseDto {
  id: string;
  userId: string;
  status: 'pending' | 'paid' | 'shipped' | 'canceled' | 'completed';
  items: OrderItemResponseDto[];
  total: number;
  currency: string;
  createdAt: string;

  constructor(
    id: string,
    userId: string,
    status: 'pending' | 'paid' | 'shipped' | 'canceled' | 'completed',
    items: OrderItemResponseDto[],
    createdAt: Date,
  ) {
    this.id = id;
    this.userId = userId;
    this.status = status;
    this.items = items;
    this.createdAt = createdAt.toISOString();

    // Calculate total from items
    if (items.length > 0) {
      this.total = items.reduce((sum, item) => sum + item.total, 0);
      this.currency = items[0].currency;
    } else {
      this.total = 0;
      this.currency = 'USD';
    }
  }
}

export class CreateOrderFromCartDto {
  userId: string;

  constructor(userId: string) {
    this.userId = userId;
  }
}
