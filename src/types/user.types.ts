export interface IUser {
  id: number;
  full_name: string;
  birth_date: Date;
  email: string;
  password: string;
  role: 'admin' | 'user';
  is_active: boolean;
  created_at?: Date;
  updated_at?: Date;
}

export type UserRole = 'admin' | 'user';

export interface IUserCreate {
  full_name: string;
  birth_date: Date;
  email: string;
  password: string;
  role?: UserRole;
}

export interface IUserUpdate {
  full_name?: string;
  birth_date?: Date;
  email?: string;
  password?: string;
  is_active?: boolean;
}