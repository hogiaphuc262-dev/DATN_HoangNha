import OrderStatusLogModels, { IOrderStatusLog } from '../models/Orders/OrderStatusLogModels';

export const createStatusLog = async (logData: Partial<IOrderStatusLog>): Promise<IOrderStatusLog> => {
  return await OrderStatusLogModels.create(logData);
};

export const getStatusLogById = async (id: string): Promise<IOrderStatusLog | null> => {
  return await OrderStatusLogModels.findById(id).populate('changed_by');
};

export const getOrderStatusLogs = async (orderId: string): Promise<IOrderStatusLog[]> => {
  return await OrderStatusLogModels.find({ order_id: orderId }).populate('changed_by').sort({ created_at: 1 }).exec();
};

export const getLatestStatus = async (orderId: string): Promise<IOrderStatusLog | null> => {
  return await OrderStatusLogModels.findOne({ order_id: orderId }).sort({ created_at: -1 }).populate('changed_by');
};
