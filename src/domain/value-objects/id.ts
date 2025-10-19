export class Id {
  private constructor(private readonly _value: string) {}

  static create(id?: string) {
    if (id && !Id.isValid(id)) throw new Error('Invalid id format');
    return new Id(id ?? Id.generate());
  }

  static generate(): string {
    return (
      'id_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 9)
    );
  }

  static isValid(value: string): boolean {
    return typeof value === 'string' && value.length > 0;
  }

  get value(): string {
    return this._value;
  }

  equals(other: Id | string): boolean {
    return other instanceof Id
      ? other._value === this._value
      : other === this._value;
  }

  toString() {
    return this._value;
  }
}
