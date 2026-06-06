import { Request, Response } from 'express';
import { HTTP_STATUS } from '../config/constants';
import * as ProductService from '../services/ProductService';

export const createProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const product = await ProductService.createProduct(req.body);

    res.status(HTTP_STATUS.CREATED).json({
      message: 'Tạo sản phẩm thành công',
      data: product
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const getProducts = async (req: Request, res: Response): Promise<void> => {
  try {
    const products = await ProductService.getAllProducts();

    res.status(HTTP_STATUS.OK).json({
      message: 'Lấy danh sách sản phẩm thành công',
      data: products
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const getProductById = async (req: Request, res: Response): Promise<void> => {
  try {
    const product = await ProductService.getProductById(req.params.id);

    if (!product) {
      res.status(HTTP_STATUS.NOT_FOUND).json({
        message: 'Sản phẩm không tồn tại'
      });
      return;
    }

    res.status(HTTP_STATUS.OK).json({
      message: 'Lấy sản phẩm thành công',
      data: product
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const updateProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const product = await ProductService.updateProduct(req.params.id, req.body);

    res.status(HTTP_STATUS.OK).json({
      message: 'Cập nhật sản phẩm thành công',
      data: product
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const deleteProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    await ProductService.deleteProduct(req.params.id);

    res.status(HTTP_STATUS.OK).json({
      message: 'Xóa sản phẩm thành công'
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const searchProducts = async (req: Request, res: Response): Promise<void> => {
  try {
    const { keyword } = req.query;

    if (!keyword) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({
        message: 'Vui lòng cung cấp từ khóa tìm kiếm'
      });
      return;
    }

    const products = await ProductService.searchProducts(keyword as string);

    res.status(HTTP_STATUS.OK).json({
      message: 'Tìm kiếm sản phẩm thành công',
      data: products
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};
