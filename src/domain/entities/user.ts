import { Id } from '../value-objects/id';

export type Role = 'user' | 'admin';

export class User {
  private constructor(
    public readonly id: Id,
    private _username: string,
    private _email: string,
    private _passwordHash: string,
    private _role: Role = 'user',
    private _createdAt: Date = new Date(),
    private _updatedAt: Date = new Date(),
  ) {}

  static create(props: {
    id?: Id | string;
    username: string;
    email: string;
    passwordHash: string;
    role?: Role;
  }) {
    const id = props.id
      ? props.id instanceof Id
        ? props.id
        : Id.create(props.id)
      : Id.create();
    return new User(
      id,
      props.username,
      props.email,
      props.passwordHash,
      props.role ?? 'user',
    );
  }

  get username() {
    return this._username;
  }

  get email() {
    return this._email;
  }

  get role() {
    return this._role;
  }

  get passwordHash() {
    return this._passwordHash;
  }

  updateProfile({ username, email }: { username?: string; email?: string }) {
    if (username) this._username = username;
    if (email) this._email = email;
    this.touch();
  }

  changePassword(newHash: string) {
    if (!newHash) throw new Error('Password hash cannot be empty');
    this._passwordHash = newHash;
    this.touch();
  }

  promoteToAdmin() {
    this._role = 'admin';
    this.touch();
  }

  private touch() {
    this._updatedAt = new Date();
  }

  toJSON() {
    return {
      id: this.id.value,
      username: this._username,
      email: this._email,
      role: this._role,
      createdAt: this._createdAt.toISOString(),
      updatedAt: this._updatedAt.toISOString(),
    };
  }
}
