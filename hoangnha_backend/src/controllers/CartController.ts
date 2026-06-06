import { Request, Response } from 'express';
import { HTTP_STATUS } from '../config/constants';
import * as CartService from '../services/CartService';
import CartItemModels from '../models/CartItems/CartItemModels';

interface AuthRequest extends Request {
  user?: any;
}

export const getCart = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { branchId } = req.query;
    const cart = await CartService.getCartByUser(req.user?.id, branchId as string);

    res.status(HTTP_STATUS.OK).json({
      message: 'Lấy giỏ hàng thành công',
      data: cart
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const addToCart = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { product_variant_id, quantity, unit_price, branchId } = req.body;

    if (!product_variant_id || !quantity || !unit_price) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({
        message: 'Vui lòng cung cấp đầy đủ thông tin'
      });
      return;
    }

    const cart = await CartService.getOrCreateCart(req.user?.id, branchId);
    const item = await CartService.addCartItem(cart._id?.toString() || '', {
      product_variant_id,
      quantity,
      unit_price,
      total_price: unit_price * quantity
    });
    await CartService.updateCartTotal(cart._id?.toString() || '');
    const updatedCart = await CartService.getCartById(cart._id?.toString() || '');

    res.status(HTTP_STATUS.OK).json({
      message: 'Thêm vào giỏ hàng thành công',
      data: updatedCart
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const updateCartItem = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { cartItemId, quantity } = req.body;

    await CartService.updateCartItem(cartItemId, { quantity, total_price: 0 });
    const item = await CartItemModels.findById(cartItemId);
    let cartId;
    if (item) {
      const updatedItem = await CartService.updateCartItem(cartItemId, {
        total_price: item.unit_price * quantity
      });
      cartId = updatedItem?.cart_id;
      await CartService.updateCartTotal(cartId?.toString() || '');
    }
    const cart = await CartService.getCartById(cartId?.toString() || '');

    res.status(HTTP_STATUS.OK).json({
      message: 'Cập nhật giỏ hàng thành công',
      data: cart
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const removeCartItem = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { cartItemId } = req.body;
    const item = await CartItemModels.findById(cartItemId);
    const cartId = item?.cart_id;

    await CartService.removeCartItem(cartItemId);
    await CartService.updateCartTotal(cartId?.toString() || '');
    const cart = await CartService.getCartById(cartId?.toString() || '');

    res.status(HTTP_STATUS.OK).json({
      message: 'Xóa khỏi giỏ hàng thành công',
      data: cart
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const clearCart = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { branchId } = req.query;
    const cart = await CartService.getCartByUser(req.user?.id, branchId as string);
    if (cart) {
      await CartService.clearCart(cart._id?.toString() || '');
    }

    res.status(HTTP_STATUS.OK).json({
      message: 'Xóa toàn bộ giỏ hàng thành công'
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};
