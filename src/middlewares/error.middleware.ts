import { Request, Response, NextFunction } from 'express';
import ApiError from '../utils/apiError';

export default (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('Error:', err);
  if (err instanceof ApiError) {
    return res.status(err.status).json({ message: err.message });
  }
  return res.status(500).json({ message: 'Непредвиденная ошибка' });
};