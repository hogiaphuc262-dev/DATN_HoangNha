import OrderItemModels, { IOrderItem } from '../models/Orders/OrderItemModels';

export const createOrderItem = async (itemData: Partial<IOrderItem>): Promise<IOrderItem> => {
  return await OrderItemModels.create(itemData);
};

export const getOrderItemById = async (id: string): Promise<IOrderItem | null> => {
  return await OrderItemModels.findById(id).populate('product_variant_id');
};

export const getOrderItems = async (orderId: string): Promise<IOrderItem[]> => {
  return await OrderItemModels.find({ order_id: orderId }).populate('product_variant_id').exec();
};

export const updateOrderItem = async (id: string, data: Partial<IOrderItem>): Promise<IOrderItem | null> => {
  return await OrderItemModels.findByIdAndUpdate(id, data, { new: true });
};

export const deleteOrderItem = async (id: string): Promise<IOrderItem | null> => {
  return await OrderItemModels.findByIdAndDelete(id);
};
