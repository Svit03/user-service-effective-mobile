import pool from '../config/database';
import { IUser, IUserCreate, IUserUpdate } from '../types/user.types';
import ApiError from '../utils/apiError';
import { hashPassword } from '../utils/passwordUtils';

export default class UserModel {
  async create(userData: IUserCreate): Promise<IUser> {
    const { full_name, birth_date, email, password, role = 'user' } = userData;
    const hashedPassword = await hashPassword(password);

    const query = `
      INSERT INTO users (full_name, birth_date, email, password, role)
      VALUES ($1, $2::timestamp with time zone, $3, $4, $5)
      RETURNING *
    `;

    const values = [full_name, birth_date, email, hashedPassword, role];

    try {
      const { rows } = await pool.query(query, values);
      return rows[0];
    } catch (error: any) {
      if (error.code === '23505') {
        throw new ApiError(400, 'Email already exists');
      }
      throw new ApiError(500, 'Failed to create user');
    }
  }

  async findByEmail(email: string): Promise<IUser | null> {
    const query = 'SELECT * FROM users WHERE email = $1';
    const { rows } = await pool.query(query, [email]);
    return rows[0] || null;
  }

  async findById(id: number): Promise<IUser | null> {
    const query = 'SELECT * FROM users WHERE id = $1';
    const { rows } = await pool.query(query, [id]);
    return rows[0] || null;
  }

  async findAll(): Promise<IUser[]> {
    const query = 'SELECT * FROM users';
    const { rows } = await pool.query(query);
    return rows;
  }

  async update(id: number, userData: IUserUpdate): Promise<IUser> {
    const { full_name, birth_date, email, password, is_active } = userData;
    let hashedPassword: string | undefined;

    if (password) {
      hashedPassword = await hashPassword(password);
    }

    const query = `
      UPDATE users
      SET 
        full_name = COALESCE($1, full_name),
        birth_date = COALESCE($2, birth_date),
        email = COALESCE($3, email),
        password = COALESCE($4, password),
        is_active = COALESCE($5, is_active)
      WHERE id = $6
      RETURNING *
    `;

    const values = [
      full_name,
      birth_date,
      email,
      hashedPassword,
      is_active,
      id,
    ];

    try {
      const { rows } = await pool.query(query, values);
      if (rows.length === 0) {
        throw new ApiError(404, 'User not found');
      }
      return rows[0];
    } catch (error: any) {
      if (error.code === '23505') {
        throw new ApiError(400, 'Email already exists');
      }
      throw new ApiError(500, 'Failed to update user');
    }
  }
}