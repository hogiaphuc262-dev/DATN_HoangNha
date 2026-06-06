import OrderModels, { IOrder } from '../models/Orders/OderModels';
import OrderItemModels from '../models/Orders/OrderItemModels';
import OrderStatusLogModels from '../models/Orders/OrderStatusLogModels';

export const createOrder = async (orderData: Partial<IOrder>): Promise<IOrder> => {
  return await OrderModels.create(orderData);
};

export const getOrderById = async (id: string): Promise<IOrder | null> => {
  return await OrderModels.findById(id).populate('items').populate('customer_id').populate('user_id');
};

export const getOrderByCode = async (code: string): Promise<IOrder | null> => {
  return await OrderModels.findOne({ code }).populate('items');
};

export const getOrdersByBranch = async (branchId: string, limit: number = 50): Promise<IOrder[]> => {
  return await OrderModels.find({ branch_id: branchId })
    .sort({ created_at: -1 })
    .limit(limit)
    .exec();
};

export const getOrdersByCustomer = async (customerId: string): Promise<IOrder[]> => {
  return await OrderModels.find({ customer_id: customerId }).sort({ created_at: -1 }).exec();
};

export const getOrdersByUser = async (userId: string): Promise<IOrder[]> => {
  return await OrderModels.find({ user_id: userId }).sort({ created_at: -1 }).exec();
};

export const getOrdersByStatus = async (branchId: string, status: string): Promise<IOrder[]> => {
  return await OrderModels.find({ branch_id: branchId, status }).exec();
};

export const updateOrderStatus = async (orderId: string, status: string, changedBy: string, notes?: string): Promise<void> => {
  await OrderModels.findByIdAndUpdate(orderId, { status });
  await OrderStatusLogModels.create({
    order_id: orderId,
    status,
    changed_by: changedBy,
    notes
  });
};

export const updateOrder = async (id: string, data: Partial<IOrder>): Promise<IOrder | null> => {
  return await OrderModels.findByIdAndUpdate(id, data, { new: true });
};

export const deleteOrder = async (id: string): Promise<IOrder | null> => {
  await OrderItemModels.deleteMany({ order_id: id });
  await OrderStatusLogModels.deleteMany({ order_id: id });
  return await OrderModels.findByIdAndDelete(id);
};

export const getOrderStatistics = async (branchId: string): Promise<any> => {
  const orders = await OrderModels.find({ branch_id: branchId });
  return {
    total_orders: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    confirmed: orders.filter(o => o.status === 'confirmed').length,
    shipping: orders.filter(o => o.status === 'shipping').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length,
    total_revenue: orders.reduce((sum, o) => sum + o.total_amount, 0)
  };
};
