import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import UserModel from '../models/user.model';
import ApiError from '../utils/apiError';
import { comparePassword } from '../utils/passwordUtils';
import { IUser } from '../types/user.types';

export async function authenticate(req: Request, res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new ApiError(401, 'Unauthorized');
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret') as { id: number };

    const userModel = new UserModel();
    const user = await userModel.findById(decoded.id);
    
    if (!user || !user.id || !user.is_active) { 
      throw new ApiError(401, 'Unauthorized');
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
}

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      throw new ApiError(400, 'Email and password are required');
    }

    const userModel = new UserModel();
    const user = await userModel.findByEmail(email);
    if (!user || !(await comparePassword(password, user.password))) {
      throw new ApiError(401, 'Invalid credentials');
    }

    if (!user.is_active) {
      throw new ApiError(403, 'User is blocked');
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '1h' }
    );

    res.json({ token });
  } catch (error) {
    next(error);
  }
}