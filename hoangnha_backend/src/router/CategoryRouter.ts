import express, { Router } from 'express';
import * as CategoryController from '../controllers/CategoryController';
import { authMiddleware, adminMiddleware } from '../middlewares/authMiddleware';

const router: Router = express.Router();

// Public routes
router.get('/', CategoryController.getCategories);
router.get('/:id', CategoryController.getCategoryById);

// Admin routes (cần token + role admin)
router.post('/', authMiddleware, adminMiddleware, CategoryController.createCategory);
router.put('/:id', authMiddleware, adminMiddleware, CategoryController.updateCategory);
router.delete('/:id', authMiddleware, adminMiddleware, CategoryController.deleteCategory);

export default router;
