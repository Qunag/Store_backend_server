export class Money {
  private constructor(
    private readonly _amount: number,
    private readonly _currency: string = 'USD',
  ) {
    if (!Number.isFinite(_amount))
      throw new Error('Money amount must be a finite number');
  }

  static of(amount: number, currency = 'USD') {
    if (!Number.isFinite(amount)) throw new Error('Invalid amount');
    return new Money(Math.round(amount * 100) / 100, currency);
  }

  get amount(): number {
    return this._amount;
  }

  get currency(): string {
    return this._currency;
  }

  add(other: Money): Money {
    this.assertSameCurrency(other);
    return new Money(this._amount + other._amount, this._currency);
  }

  subtract(other: Money): Money {
    this.assertSameCurrency(other);
    const result = this._amount - other._amount;
    if (result < 0) throw new Error('Resulting money cannot be negative');
    return new Money(result, this._currency);
  }

  multiply(factor: number): Money {
    if (!Number.isFinite(factor) || factor < 0)
      throw new Error('Invalid factor');
    return new Money(
      Math.round(this._amount * factor * 100) / 100,
      this._currency,
    );
  }

  equals(other: Money): boolean {
    return this._currency === other._currency && this._amount === other._amount;
  }

  private assertSameCurrency(other: Money) {
    if (this._currency !== other._currency)
      throw new Error('Currency mismatch');
  }

  toJSON() {
    return { amount: this._amount, currency: this._currency };
  }
}
