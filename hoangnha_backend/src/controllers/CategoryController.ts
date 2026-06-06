import { Request, Response } from 'express';
import { HTTP_STATUS } from '../config/constants';
import * as CategoryService from '../services/CategoryService';

export const createCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const category = await CategoryService.createCategory(req.body);

    res.status(HTTP_STATUS.CREATED).json({
      message: 'Tạo danh mục thành công',
      data: category
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const getCategories = async (req: Request, res: Response): Promise<void> => {
  try {
    const categories = await CategoryService.getAllCategories();

    res.status(HTTP_STATUS.OK).json({
      message: 'Lấy danh mục thành công',
      data: categories
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const getCategoryById = async (req: Request, res: Response): Promise<void> => {
  try {
    const category = await CategoryService.getCategoryById(req.params.id);

    if (!category) {
      res.status(HTTP_STATUS.NOT_FOUND).json({
        message: 'Danh mục không tồn tại'
      });
      return;
    }

    res.status(HTTP_STATUS.OK).json({
      message: 'Lấy danh mục thành công',
      data: category
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const updateCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const category = await CategoryService.updateCategory(req.params.id, req.body);

    res.status(HTTP_STATUS.OK).json({
      message: 'Cập nhật danh mục thành công',
      data: category
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const deleteCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    await CategoryService.deleteCategory(req.params.id);

    res.status(HTTP_STATUS.OK).json({
      message: 'Xóa danh mục thành công'
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};
