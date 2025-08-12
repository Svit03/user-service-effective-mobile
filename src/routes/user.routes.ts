import express from 'express';
import UserController from '../controllers/user.controller';
import { authenticate, login } from '../middlewares/auth.middleware';
import roleMiddleware from '../middlewares/role.middleware';

const router = express.Router();
const userController = new UserController();

router.post('/register', userController.register.bind(userController));
router.post('/login', login);

router.get('/:id', authenticate, roleMiddleware({ roles: ['admin'], allowOwn: true }), userController.getUserById.bind(userController));

router.get('/', authenticate, roleMiddleware({ roles: ['admin'] }), userController.getAllUsers.bind(userController));

router.patch('/:id/toggle-status', authenticate, roleMiddleware({ roles: ['admin'] }), userController.toggleUserStatus.bind(userController));

export default router;
