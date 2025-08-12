import { Request, Response, NextFunction } from 'express';
import UserService from '../services/user.service';
import { IUserCreate } from '../types/user.types';
import ApiError from '../utils/apiError';

export default class UserController {
  private userService = new UserService();

  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const userData: IUserCreate = req.body;
      const user = await this.userService.register(userData);
      res.status(201).json(user);
    } catch (error) {
      next(error);
    }
  }

  async getUserById(req: Request, res: Response, next: NextFunction) {
    try {
        const id = parseInt(req.params.id);
        const user = await this.userService.getUserById(id);
        res.json(user);
      } catch (error) {
        next(error);
      }
  }

  async getAllUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const users = await this.userService.getAllUsers();
      res.json(users);
    } catch (error) {
      next(error);
    }
  }

  async toggleUserStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id);
      const user = await this.userService.toggleUserStatus(id);
      res.json(user);
    } catch (error) {
      next(error);
    }
  }
}