import { Id } from '../value-objects/id';
import { Money } from '../value-objects/money';
import { DomainError } from '../errors/domain-errors';

export class OrderItem {
  private constructor(
    public readonly id: Id,
    public readonly productId: string,
    private _quantity: number,
    private _unitPrice: Money,
  ) {}

  static create(props: {
    id?: Id | string;
    productId: string;
    quantity: number;
    unitPrice: Money;
  }) {
    if (!props.productId) throw new DomainError('productId required');
    if (!Number.isInteger(props.quantity) || props.quantity <= 0)
      throw new DomainError('quantity must be integer > 0');
    if (props.unitPrice.amount < 0)
      throw new DomainError('unit price cannot be negative');

    const id = props.id
      ? props.id instanceof Id
        ? props.id
        : Id.create(props.id)
      : Id.create();
    return new OrderItem(id, props.productId, props.quantity, props.unitPrice);
  }

  get quantity() {
    return this._quantity;
  }

  get unitPrice() {
    return this._unitPrice;
  }

  total(): Money {
    return this._unitPrice.multiply(this._quantity);
  }

  changeQuantity(newQty: number) {
    if (!Number.isInteger(newQty) || newQty <= 0)
      throw new DomainError('quantity must be integer > 0');
    this._quantity = newQty;
  }

  toJSON() {
    return {
      id: this.id.value,
      productId: this.productId,
      quantity: this._quantity,
      unitPrice: this._unitPrice.toJSON(),
      total: this.total().toJSON(),
    };
  }
}
