import { Request, Response } from 'express';
import { HTTP_STATUS } from '../config/constants';
import * as ReviewService from '../services/ReviewService';

interface AuthRequest extends Request {
  user?: any;
}

export const createReview = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { product_id, rating, title, comment } = req.body;

    const review = await ReviewService.createReview({
      product_id,
      user_id: req.user?.id,
      rating,
      title,
      comment
    });

    res.status(HTTP_STATUS.CREATED).json({
      message: 'Tạo đánh giá thành công',
      data: review
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const getProductReviews = async (req: Request, res: Response): Promise<void> => {
  try {
    const reviews = await ReviewService.getProductReviews(req.params.productId);

    res.status(HTTP_STATUS.OK).json({
      message: 'Lấy danh sách đánh giá thành công',
      data: reviews
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const getReviewById = async (req: Request, res: Response): Promise<void> => {
  try {
    const review = await ReviewService.getReviewById(req.params.id);

    if (!review) {
      res.status(HTTP_STATUS.NOT_FOUND).json({
        message: 'Đánh giá không tồn tại'
      });
      return;
    }

    res.status(HTTP_STATUS.OK).json({
      message: 'Lấy đánh giá thành công',
      data: review
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const updateReview = async (req: Request, res: Response): Promise<void> => {
  try {
    const review = await ReviewService.updateReview(req.params.id, req.body);

    res.status(HTTP_STATUS.OK).json({
      message: 'Cập nhật đánh giá thành công',
      data: review
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const deleteReview = async (req: Request, res: Response): Promise<void> => {
  try {
    await ReviewService.deleteReview(req.params.id);

    res.status(HTTP_STATUS.OK).json({
      message: 'Xóa đánh giá thành công'
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const getUserReviews = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const reviews = await ReviewService.getUserReviews(req.user?.id);

    res.status(HTTP_STATUS.OK).json({
      message: 'Lấy danh sách đánh giá của bạn thành công',
      data: reviews
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};
