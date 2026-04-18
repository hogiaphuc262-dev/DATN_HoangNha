import express, { Router } from 'express';
import * as ReviewController from '../controllers/ReviewController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router: Router = express.Router();

// Public routes
router.get('/product/:productId', ReviewController.getProductReviews);
router.get('/:id', ReviewController.getReviewById);

// Customer routes (cần token)
router.post('/', authMiddleware, ReviewController.createReview);
router.put('/:id', authMiddleware, ReviewController.updateReview);
router.delete('/:id', authMiddleware, ReviewController.deleteReview);
router.get('/user/my-reviews', authMiddleware, ReviewController.getUserReviews);

export default router;
