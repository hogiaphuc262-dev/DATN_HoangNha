import express, { Router } from 'express';
import * as UserController from '../controllers/Usercontroller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router: Router = express.Router();

// Auth routes (không cần token)
router.post('/register', UserController.register);
router.post('/login', UserController.login);

// User routes (cần token)
router.get('/profile', authMiddleware, UserController.getProfile);
router.put('/profile', authMiddleware, UserController.updateProfile);

export default router;
