import { Request, Response, NextFunction } from 'express';
import { HTTP_STATUS } from '../config/constants';

export const errorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error('🔴 Error:', error.message);
  
  res.status(error.status || HTTP_STATUS.INTERNAL_ERROR).json({
    message: error.message || 'Lỗi server',
    error: process.env.NODE_ENV === 'development' ? error : undefined
  });
};

export class AppError extends Error {
  constructor(public message: string, public status: number) {
    super(message);
  }
}
