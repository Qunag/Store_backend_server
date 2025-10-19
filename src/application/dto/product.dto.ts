export class CreateProductDto {
  name: string;
  description?: string;
  price: number;
  currency: string;
  stock: number;
  categoryId?: string;

  constructor(
    name: string,
    price: number,
    currency: string,
    stock: number,
    description?: string,
    categoryId?: string,
  ) {
    this.name = name;
    this.description = description;
    this.price = price;
    this.currency = currency;
    this.stock = stock;
    this.categoryId = categoryId;
  }
}

export class UpdateProductDto {
  name?: string;
  description?: string;
  price?: number;
  currency?: string;
  stock?: number;
  categoryId?: string;

  constructor(data: Partial<UpdateProductDto>) {
    this.name = data.name;
    this.description = data.description;
    this.price = data.price;
    this.currency = data.currency;
    this.stock = data.stock;
    this.categoryId = data.categoryId;
  }
}

export class ProductResponseDto {
  id: string;
  name: string;
  description?: string;
  price: number;
  currency: string;
  stock: number;
  categoryId?: string;
  categoryName?: string;
  createdAt: string;
  updatedAt: string;

  constructor(
    id: string,
    name: string,
    price: number,
    currency: string,
    stock: number,
    createdAt: Date,
    updatedAt: Date,
    description?: string,
    categoryId?: string,
    categoryName?: string,
  ) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.price = price;
    this.currency = currency;
    this.stock = stock;
    this.categoryId = categoryId;
    this.categoryName = categoryName;
    this.createdAt = createdAt.toISOString();
    this.updatedAt = updatedAt.toISOString();
  }
}

export class ProductSearchDto {
  keyword?: string;
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;

  constructor(data: Partial<ProductSearchDto>) {
    this.keyword = data.keyword;
    this.categoryId = data.categoryId;
    this.minPrice = data.minPrice;
    this.maxPrice = data.maxPrice;
    this.inStock = data.inStock;
  }
}

export class UpdateStockDto {
  productId: string;
  quantity: number;
  operation: 'add' | 'subtract' | 'set';

  constructor(
    productId: string,
    quantity: number,
    operation: 'add' | 'subtract' | 'set',
  ) {
    this.productId = productId;
    this.quantity = quantity;
    this.operation = operation;
  }
}
