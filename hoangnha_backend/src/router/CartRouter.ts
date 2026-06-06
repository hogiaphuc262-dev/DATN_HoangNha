import express, { Router } from 'express';
import * as CartController from '../controllers/CartController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router: Router = express.Router();

// All cart routes need authentication
router.get('/', authMiddleware, CartController.getCart);
router.post('/add', authMiddleware, CartController.addToCart);
router.put('/update', authMiddleware, CartController.updateCartItem);
router.delete('/remove', authMiddleware, CartController.removeCartItem);
router.delete('/clear', authMiddleware, CartController.clearCart);

export default router;
