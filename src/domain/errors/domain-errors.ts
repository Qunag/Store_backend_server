export class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DomainError';
  }
}

export class InsufficientStockError extends DomainError {
  constructor(message = 'Insufficient stock') {
    super(message);
    this.name = 'InsufficientStockError';
  }
}

export class InvalidOperationError extends DomainError {
  constructor(message = 'Invalid operation') {
    super(message);
    this.name = 'InvalidOperationError';
  }
}
