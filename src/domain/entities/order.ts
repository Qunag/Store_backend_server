import { Id } from '../value-objects/id';
import { OrderItem } from './orderItem';
import { Money } from '../value-objects/money';
import { DomainError } from '../errors/domain-errors';

export type OrderStatus =
  | 'pending'
  | 'paid'
  | 'shipped'
  | 'canceled'
  | 'completed';

export class Order {
  private constructor(
    public readonly id: Id,
    public readonly userId: string,
    private _items: OrderItem[] = [],
    private _status: OrderStatus = 'pending',
    private _createdAt: Date = new Date(),
  ) {}

  static create(props: {
    id?: Id | string;
    userId: string;
    items?: OrderItem[];
  }) {
    if (!props.userId) throw new DomainError('userId required');
    const id = props.id
      ? props.id instanceof Id
        ? props.id
        : Id.create(props.id)
      : Id.create();
    return new Order(id, props.userId, props.items ?? []);
  }

  addItem(item: OrderItem) {
    if (!item) throw new DomainError('item required');
    // if product already in order, aggregate quantity
    const idx = this._items.findIndex((i) => i.productId === item.productId);
    if (idx >= 0) {
      const existing = this._items[idx];
      existing.changeQuantity(existing.quantity + item.quantity);
    } else {
      this._items.push(item);
    }
  }

  removeItem(orderItemId: string) {
    this._items = this._items.filter((i) => i.id.value !== orderItemId);
  }

  items(): OrderItem[] {
    return [...this._items];
  }

  total(): Money {
    if (this._items.length === 0) return Money.of(0);
    return this._items.reduce(
      (acc, it) => acc.add(it.total()),
      Money.of(0, this._items[0].unitPrice.currency),
    );
  }

  markAs(status: OrderStatus) {
    // implement allowed transitions if needed
    this._status = status;
  }

  get status() {
    return this._status;
  }

  toJSON() {
    return {
      id: this.id.value,
      userId: this.userId,
      items: this._items.map((i) => i.toJSON()),
      status: this._status,
      total: this.total().toJSON(),
      createdAt: this._createdAt,
    };
  }
}
