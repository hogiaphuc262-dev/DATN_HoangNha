import express, { Router } from 'express';
import * as OrderController from '../controllers/OrderController';
import { authMiddleware, adminMiddleware } from '../middlewares/authMiddleware';

const router: Router = express.Router();

// Customer routes (cần token)
router.post('/', authMiddleware, OrderController.createOrder);
router.get('/', authMiddleware, OrderController.getOrders);
router.get('/:id', authMiddleware, OrderController.getOrderById);
router.delete('/:id/cancel', authMiddleware, OrderController.cancelOrder);

// Admin routes (cần token + role admin)
router.put('/:id/status', authMiddleware, adminMiddleware, OrderController.updateOrderStatus);
router.put('/:id/payment', authMiddleware, adminMiddleware, OrderController.updatePaymentStatus);

export default router;
