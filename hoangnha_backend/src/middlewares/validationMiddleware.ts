import { Request, Response, NextFunction } from 'express';
import { HTTP_STATUS, MESSAGES } from '../config/constants';

export const validateEmail = (email: string): boolean => {
  const reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  return reg.test(email);
};

export const validatePassword = (password: string): boolean => {
  return password.length >= 6;
};

export const validateRequired = (...fields: any[]): boolean => {
  return fields.every(field => field !== undefined && field !== null && field !== '');
};

export const validationMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  // Có thể mở rộng sau
  next();
};
