import CartModels, { ICart } from '../models/Carts/CartModels';
import CartItemModels, { ICartItem } from '../models/CartItems/CartItemModels';

export const createCart = async (cartData: Partial<ICart>): Promise<ICart> => {
  return await CartModels.create(cartData);
};

export const getCartById = async (cartId: string): Promise<ICart | null> => {
  return await CartModels.findById(cartId).populate('items');
};

export const getCartByUser = async (userId: string, branchId: string): Promise<ICart | null> => {
  return await CartModels.findOne({ user_id: userId, branch_id: branchId }).populate('items');
};

export const getOrCreateCart = async (userId: string, branchId: string): Promise<ICart> => {
  let cart = await CartModels.findOne({ user_id: userId, branch_id: branchId });
  if (!cart) {
    cart = await CartModels.create({
      user_id: userId,
      branch_id: branchId,
      items: [],
      total_items: 0,
      total_price: 0
    });
  }
  return cart;
};

export const addCartItem = async (cartId: string, itemData: Partial<ICartItem>): Promise<ICartItem> => {
  return await CartItemModels.create({ cart_id: cartId, ...itemData });
};

export const removeCartItem = async (itemId: string): Promise<ICartItem | null> => {
  return await CartItemModels.findByIdAndDelete(itemId);
};

export const updateCartItem = async (itemId: string, data: Partial<ICartItem>): Promise<ICartItem | null> => {
  return await CartItemModels.findByIdAndUpdate(itemId, data, { new: true });
};

export const updateCartTotal = async (cartId: string): Promise<void> => {
  const items = await CartItemModels.find({ cart_id: cartId });
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.total_price, 0);

  await CartModels.findByIdAndUpdate(cartId, {
    total_items: totalItems,
    total_price: totalPrice
  });
};

export const clearCart = async (cartId: string): Promise<void> => {
  await CartItemModels.deleteMany({ cart_id: cartId });
  await CartModels.findByIdAndUpdate(cartId, {
    items: [],
    total_items: 0,
    total_price: 0
  });
};

export const deleteCart = async (cartId: string): Promise<ICart | null> => {
  return await CartModels.findByIdAndDelete(cartId);
};
