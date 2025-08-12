import UserModel from '../models/user.model';
import { IUser, IUserCreate, IUserUpdate } from '../types/user.types';
import ApiError from '../utils/apiError';

export default class UserService {
  private userModel = new UserModel();

  async register(userData: IUserCreate): Promise<IUser> {
    return this.userModel.create(userData);
  }

  async getUserById(id: number): Promise<IUser> {
    const user = await this.userModel.findById(id);
    if (!user) {
      throw new ApiError(404, 'User not found');
    }
    return user;
  }

  async getAllUsers(): Promise<IUser[]> {
    return this.userModel.findAll();
  }


  async toggleUserStatus(id: number): Promise<IUser> {
    const user = await this.userModel.findById(id);
    if (!user) {
      throw new ApiError(404, 'User not found');
    }
    return this.userModel.update(id, { is_active: !user.is_active });
  }
}