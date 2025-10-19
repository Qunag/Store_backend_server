export class CreateCategoryDto {
  name: string;

  constructor(name: string) {
    this.name = name;
  }
}

export class UpdateCategoryDto {
  name?: string;

  constructor(data: Partial<UpdateCategoryDto>) {
    this.name = data.name;
  }
}

export class CategoryResponseDto {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  productCount?: number;

  constructor(
    id: string,
    name: string,
    createdAt: Date,
    updatedAt: Date,
    productCount?: number,
  ) {
    this.id = id;
    this.name = name;
    this.createdAt = createdAt.toISOString();
    this.updatedAt = updatedAt.toISOString();
    this.productCount = productCount;
  }
}
