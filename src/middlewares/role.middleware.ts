import { Request, Response, NextFunction } from 'express';
import ApiError from '../utils/apiError';

interface RoleMiddlewareOptions {
  roles: string[];
  allowOwn?: boolean; 
}

export default function roleMiddleware(options: RoleMiddlewareOptions) {
  return (req: Request, res: Response, next: NextFunction) => {
    const { user } = req;
    if (!user || !user.role) {
      return next(new ApiError(401, 'Unauthorized'));
    }

    const { roles, allowOwn } = options;
    const userRole = user.role;
    const requestedId = parseInt(req.params.id, 10);

    if (roles.includes(userRole)) {
      return next();
    }

    if (allowOwn && requestedId && user.id === requestedId) {
      return next();
    }

    return next(new ApiError(403, 'Insufficient permissions'));
  };
}