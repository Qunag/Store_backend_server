import { Id } from '../value-objects/id';
import { DomainError } from '../errors/domain-errors';

export class CartItem {
  private constructor(
    public readonly id: Id,
    public readonly productId: string,
    private _quantity: number,
  ) {}

  static create(props: {
    id?: Id | string;
    productId: string;
    quantity?: number;
  }) {
    if (!props.productId) throw new DomainError('productId required');
    const qty = props.quantity ?? 1;
    if (!Number.isInteger(qty) || qty <= 0)
      throw new DomainError('quantity must be integer > 0');

    const id = props.id
      ? props.id instanceof Id
        ? props.id
        : Id.create(props.id)
      : Id.create();
    return new CartItem(id, props.productId, qty);
  }

  get quantity() {
    return this._quantity;
  }

  changeQuantity(q: number) {
    if (!Number.isInteger(q) || q <= 0)
      throw new DomainError('quantity must be integer > 0');
    this._quantity = q;
  }

  toJSON() {
    return {
      id: this.id.value,
      productId: this.productId,
      quantity: this._quantity,
    };
  }
}
