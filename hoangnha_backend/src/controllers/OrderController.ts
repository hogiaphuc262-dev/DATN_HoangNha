import { Request, Response } from 'express';
import { HTTP_STATUS } from '../config/constants';
import * as OrderService from '../services/OrderService';

interface AuthRequest extends Request {
  user?: any;
}

export const createOrder = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { items, shipping_address, payment_method, branch_id } = req.body;

    const order = await OrderService.createOrder({
      branch_id,
      code: `ORD-${Date.now()}`,
      user_id: req.user?.id,
      shipping_address,
      items: [],
      subtotal: 0,
      total_amount: 0,
      payment_method: payment_method || 'cod',
      status: 'pending',
      payment_status: 'unpaid'
    });

    res.status(HTTP_STATUS.CREATED).json({
      message: 'Tạo đơn hàng thành công',
      data: order
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const getOrders = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const orders = await OrderService.getOrdersByUser(req.user?.id);

    res.status(HTTP_STATUS.OK).json({
      message: 'Lấy danh sách đơn hàng thành công',
      data: orders
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const getOrderById = async (req: Request, res: Response): Promise<void> => {
  try {
    const order = await OrderService.getOrderById(req.params.id);

    if (!order) {
      res.status(HTTP_STATUS.NOT_FOUND).json({
        message: 'Đơn hàng không tồn tại'
      });
      return;
    }

    res.status(HTTP_STATUS.OK).json({
      message: 'Lấy chi tiết đơn hàng thành công',
      data: order
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const updateOrderStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { status, notes } = req.body;
    const authRequest = req as any;

    await OrderService.updateOrderStatus(req.params.id, status, authRequest.user?.id, notes);
    const order = await OrderService.getOrderById(req.params.id);

    res.status(HTTP_STATUS.OK).json({
      message: 'Cập nhật trạng thái đơn hàng thành công',
      data: order
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const updatePaymentStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { paymentStatus } = req.body;

    const order = await OrderService.updateOrder(req.params.id, { payment_status: paymentStatus });

    res.status(HTTP_STATUS.OK).json({
      message: 'Cập nhật trạng thái thanh toán thành công',
      data: order
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};

export const cancelOrder = async (req: Request, res: Response): Promise<void> => {
  try {
    const order = await OrderService.updateOrder(req.params.id, { status: 'cancelled', payment_status: 'refunded' });

    res.status(HTTP_STATUS.OK).json({
      message: 'Hủy đơn hàng thành công',
      data: order
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      message: errorMessage
    });
  }
};
