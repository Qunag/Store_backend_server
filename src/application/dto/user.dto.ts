export class CreateUserDto {
  username: string;
  email: string;
  password: string;
  role?: 'user' | 'admin';

  constructor(
    username: string,
    email: string,
    password: string,
    role?: 'user' | 'admin',
  ) {
    this.username = username;
    this.email = email;
    this.password = password;
    this.role = role || 'user';
  }
}

export class UpdateUserDto {
  username?: string;
  email?: string;
  password?: string;
  role?: 'user' | 'admin';

  constructor(data: Partial<UpdateUserDto>) {
    this.username = data.username;
    this.email = data.email;
    this.password = data.password;
    this.role = data.role;
  }
}

export class UserResponseDto {
  id: string;
  username: string;
  email: string;
  role: 'user' | 'admin';
  createdAt: string;
  updatedAt: string;

  constructor(
    id: string,
    username: string,
    email: string,
    role: 'user' | 'admin',
    createdAt: Date,
    updatedAt: Date,
  ) {
    this.id = id;
    this.username = username;
    this.email = email;
    this.role = role;
    this.createdAt = createdAt.toISOString();
    this.updatedAt = updatedAt.toISOString();
  }
}

export class LoginDto {
  email: string;
  password: string;

  constructor(email: string, password: string) {
    this.email = email;
    this.password = password;
  }
}

export class LoginResponseDto {
  user: UserResponseDto;
  accessToken: string;

  constructor(user: UserResponseDto, accessToken: string) {
    this.user = user;
    this.accessToken = accessToken;
  }
}
