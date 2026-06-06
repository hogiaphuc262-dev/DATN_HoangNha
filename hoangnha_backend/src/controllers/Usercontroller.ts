import { Request, Response } from 'express';
import { HTTP_STATUS, MESSAGES } from '../config/constants';
import * as UserService from '../services/UserService';
import { validateEmail, validatePassword, validateRequired } from '../middlewares/validationMiddleware';

interface AuthRequest extends Request {
  user?: any;
}

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password, confirmPassword, phone } = req.body;

    if (!validateRequired(name, email, password, confirmPassword, phone)) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({
        message: MESSAGES.MISSING_FIELDS
      });
      return;
    }

    if (!validateEmail(email)) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({
        message: MESSAGES.INVALID_EMAIL
      });
      return;
    }

    if (!validatePassword(password)) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({
        message: MESSAGES.PASSWORD_TOO_SHORT
      });
      return;
    }

    if (password !== confirmPassword) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({
        message: MESSAGES.PASSWORD_MISMATCH
      });
      return;
    }

    const user = await UserService.createUser({ full_name: name, email, password, phone });

    res.status(HTTP_STATUS.CREATED).json({
      message: 'Đăng ký thành công',
      data: user
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!validateRequired(email, password)) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({
        message: MESSAGES.MISSING_FIELDS
      });
      return;
    }

    const result = await UserService.loginUser(email, password);

    res.status(HTTP_STATUS.OK).json({
      message: 'Đăng nhập thành công',
      data: result
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const getProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await UserService.getUserById(req.user?.id);

    if (!user) {
      res.status(HTTP_STATUS.NOT_FOUND).json({
        message: MESSAGES.USER_NOT_FOUND
      });
      return;
    }

    res.status(HTTP_STATUS.OK).json({
      message: 'Lấy thông tin thành công',
      data: user
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const updateProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { full_name, phone, avatar_url } = req.body;

    const user = await UserService.updateUser(req.user?.id, {
      full_name,
      phone,
      avatar_url
    });

    res.status(HTTP_STATUS.OK).json({
      message: 'Cập nhật thông tin thành công',
      data: user
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const createUser = register;
