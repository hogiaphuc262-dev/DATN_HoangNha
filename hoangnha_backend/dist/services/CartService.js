"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCart = exports.clearCart = exports.updateCartTotal = exports.updateCartItem = exports.removeCartItem = exports.addCartItem = exports.getOrCreateCart = exports.getCartByUser = exports.getCartById = exports.createCart = void 0;
const CartModels_1 = __importDefault(require("../models/Carts/CartModels"));
const CartItemModels_1 = __importDefault(require("../models/CartItems/CartItemModels"));
const createCart = async (cartData) => {
    return await CartModels_1.default.create(cartData);
};
exports.createCart = createCart;
const getCartById = async (cartId) => {
    return await CartModels_1.default.findById(cartId).populate('items');
};
exports.getCartById = getCartById;
const getCartByUser = async (userId, branchId) => {
    return await CartModels_1.default.findOne({ user_id: userId, branch_id: branchId }).populate('items');
};
exports.getCartByUser = getCartByUser;
const getOrCreateCart = async (userId, branchId) => {
    let cart = await CartModels_1.default.findOne({ user_id: userId, branch_id: branchId });
    if (!cart) {
        cart = await CartModels_1.default.create({
            user_id: userId,
            branch_id: branchId,
            items: [],
            total_items: 0,
            total_price: 0
        });
    }
    return cart;
};
exports.getOrCreateCart = getOrCreateCart;
const addCartItem = async (cartId, itemData) => {
    return await CartItemModels_1.default.create({ cart_id: cartId, ...itemData });
};
exports.addCartItem = addCartItem;
const removeCartItem = async (itemId) => {
    return await CartItemModels_1.default.findByIdAndDelete(itemId);
};
exports.removeCartItem = removeCartItem;
const updateCartItem = async (itemId, data) => {
    return await CartItemModels_1.default.findByIdAndUpdate(itemId, data, { new: true });
};
exports.updateCartItem = updateCartItem;
const updateCartTotal = async (cartId) => {
    const items = await CartItemModels_1.default.find({ cart_id: cartId });
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = items.reduce((sum, item) => sum + item.total_price, 0);
    await CartModels_1.default.findByIdAndUpdate(cartId, {
        total_items: totalItems,
        total_price: totalPrice
    });
};
exports.updateCartTotal = updateCartTotal;
const clearCart = async (cartId) => {
    await CartItemModels_1.default.deleteMany({ cart_id: cartId });
    await CartModels_1.default.findByIdAndUpdate(cartId, {
        items: [],
        total_items: 0,
        total_price: 0
    });
};
exports.clearCart = clearCart;
const deleteCart = async (cartId) => {
    return await CartModels_1.default.findByIdAndDelete(cartId);
};
exports.deleteCart = deleteCart;
//# sourceMappingURL=CartService.js.map