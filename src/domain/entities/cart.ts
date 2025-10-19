import { Id } from '../value-objects/id';
import { CartItem } from './cartItem';
import { DomainError } from '../errors/domain-errors';

export class Cart {
  private constructor(
    public readonly id: Id,
    public readonly userId: string,
    private _items: CartItem[] = [],
    private _createdAt: Date = new Date(),
    private _updatedAt: Date = new Date(),
  ) {}

  static create(props: {
    id?: Id | string;
    userId: string;
    items?: CartItem[];
  }) {
    if (!props.userId) throw new DomainError('userId required');
    const id = props.id
      ? props.id instanceof Id
        ? props.id
        : Id.create(props.id)
      : Id.create();
    return new Cart(id, props.userId, props.items ?? []);
  }

  items() {
    return [...this._items];
  }

  addItem(item: CartItem) {
    if (!item) throw new DomainError('item required');
    const idx = this._items.findIndex((i) => i.productId === item.productId);
    if (idx >= 0) {
      const existing = this._items[idx];
      existing.changeQuantity(existing.quantity + item.quantity);
    } else {
      this._items.push(item);
    }
    this.touch();
  }

  removeItem(itemId: string) {
    this._items = this._items.filter((i) => i.id.value !== itemId);
    this.touch();
  }

  updateItemQuantity(itemId: string, quantity: number) {
    const item = this._items.find((i) => i.id.value === itemId);
    if (!item) throw new DomainError('item not found');
    item.changeQuantity(quantity);
    this.touch();
  }

  clear() {
    this._items = [];
    this.touch();
  }

  private touch() {
    this._updatedAt = new Date();
  }

  toJSON() {
    return {
      id: this.id.value,
      userId: this.userId,
      items: this._items.map((i) => i.toJSON()),
      createdAt: this._createdAt,
      updatedAt: this._updatedAt,
    };
  }
}
