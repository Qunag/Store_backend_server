import { Id } from '../value-objects/id';
import { Money } from '../value-objects/money';
import { DomainError, InsufficientStockError } from '../errors/domain-errors';

export class Product {
  private constructor(
    public readonly id: Id,
    private _name: string,
    private _description: string | null,
    private _price: Money,
    private _stock: number,
    private _categoryId?: string | null,
    private _createdAt: Date = new Date(),
    private _updatedAt: Date = new Date(),
  ) {}

  static create(props: {
    id?: Id | string;
    name: string;
    description?: string | null;
    price: Money;
    stock?: number;
    categoryId?: string | null;
  }) {
    if (!props.name || props.name.trim().length === 0)
      throw new DomainError('Product name required');
    if (props.price.amount < 0)
      throw new DomainError('Price cannot be negative');
    if (props.stock && props.stock < 0)
      throw new DomainError('Stock cannot be negative');

    const id = props.id
      ? props.id instanceof Id
        ? props.id
        : Id.create(props.id)
      : Id.create();
    return new Product(
      id,
      props.name.trim(),
      props.description ?? null,
      props.price,
      props.stock ?? 0,
      props.categoryId ?? null,
    );
  }

  updateDetails({
    name,
    description,
    price,
    categoryId,
  }: {
    name?: string;
    description?: string | null;
    price?: Money;
    categoryId?: string | null;
  }) {
    if (name) {
      if (name.trim().length === 0)
        throw new DomainError('Product name required');
      this._name = name.trim();
    }
    if (description !== undefined) this._description = description;
    if (price) {
      if (price.amount < 0) throw new DomainError('Price cannot be negative');
      this._price = price;
    }
    if (categoryId !== undefined) this._categoryId = categoryId;
    this._updatedAt = new Date();
  }

  decreaseStock(qty: number) {
    if (qty <= 0) throw new DomainError('Quantity must be positive');
    if (this._stock < qty) throw new InsufficientStockError();
    this._stock -= qty;
    this._updatedAt = new Date();
  }

  increaseStock(qty: number) {
    if (qty <= 0) throw new DomainError('Quantity must be positive');
    this._stock += qty;
    this._updatedAt = new Date();
  }

  get price(): Money {
    return this._price;
  }

  get stock(): number {
    return this._stock;
  }

  get name(): string {
    return this._name;
  }

  get description(): string | null {
    return this._description;
  }

  get categoryId(): string | null {
    return this._categoryId ?? null;
  }

  toJSON() {
    return {
      id: this.id.value,
      name: this._name,
      description: this._description,
      price: this._price.toJSON(),
      stock: this._stock,
      categoryId: this._categoryId,
      createdAt: this._createdAt,
      updatedAt: this._updatedAt,
    };
  }
}
