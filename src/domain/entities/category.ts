import { Id } from '../value-objects/id';

export class Category {
  private constructor(
    public readonly id: Id,
    private _name: string,
    private _createdAt: Date = new Date(),
    private _updatedAt: Date = new Date(),
  ) {}

  static create(props: { id?: Id | string; name: string }) {
    const id = props.id
      ? props.id instanceof Id
        ? props.id
        : Id.create(props.id)
      : Id.create();
    if (!props.name || props.name.trim().length === 0)
      throw new Error('Category name is required');
    return new Category(id, props.name.trim());
  }

  rename(newName: string) {
    if (!newName || newName.trim().length === 0)
      throw new Error('Name is required');
    this._name = newName.trim();
    this._updatedAt = new Date();
  }

  get name() {
    return this._name;
  }

  toJSON() {
    return {
      id: this.id.value,
      name: this._name,
      createdAt: this._createdAt,
      updatedAt: this._updatedAt,
    };
  }
}
