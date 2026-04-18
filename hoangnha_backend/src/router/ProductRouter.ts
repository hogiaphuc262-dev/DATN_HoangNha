import express, { Router } from 'express';
import * as ProductController from '../controllers/ProductController';
import { authMiddleware, adminMiddleware } from '../middlewares/authMiddleware';

const router: Router = express.Router();

// Public routes
router.get('/', ProductController.getProducts);
router.get('/search', ProductController.searchProducts);
router.get('/:id', ProductController.getProductById);

// Admin routes (cần token + role admin)
router.post('/', authMiddleware, adminMiddleware, ProductController.createProduct);
router.put('/:id', authMiddleware, adminMiddleware, ProductController.updateProduct);
router.delete('/:id', authMiddleware, adminMiddleware, ProductController.deleteProduct);

export default router;
