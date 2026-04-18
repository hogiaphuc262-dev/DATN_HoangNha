"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.clearCart = exports.removeCartItem = exports.updateCartItem = exports.addToCart = exports.getCart = void 0;
const constants_1 = require("../config/constants");
const CartService = __importStar(require("../services/CartService"));
const CartItemModels_1 = __importDefault(require("../models/CartItems/CartItemModels"));
const getCart = async (req, res) => {
    try {
        const { branchId } = req.query;
        const cart = await CartService.getCartByUser(req.user?.id, branchId);
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Lấy giỏ hàng thành công',
            data: cart
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.getCart = getCart;
const addToCart = async (req, res) => {
    try {
        const { product_variant_id, quantity, unit_price, branchId } = req.body;
        if (!product_variant_id || !quantity || !unit_price) {
            res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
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
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Thêm vào giỏ hàng thành công',
            data: updatedCart
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.addToCart = addToCart;
const updateCartItem = async (req, res) => {
    try {
        const { cartItemId, quantity } = req.body;
        await CartService.updateCartItem(cartItemId, { quantity, total_price: 0 });
        const item = await CartItemModels_1.default.findById(cartItemId);
        let cartId;
        if (item) {
            const updatedItem = await CartService.updateCartItem(cartItemId, {
                total_price: item.unit_price * quantity
            });
            cartId = updatedItem?.cart_id;
            await CartService.updateCartTotal(cartId?.toString() || '');
        }
        const cart = await CartService.getCartById(cartId?.toString() || '');
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Cập nhật giỏ hàng thành công',
            data: cart
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.updateCartItem = updateCartItem;
const removeCartItem = async (req, res) => {
    try {
        const { cartItemId } = req.body;
        const item = await CartItemModels_1.default.findById(cartItemId);
        const cartId = item?.cart_id;
        await CartService.removeCartItem(cartItemId);
        await CartService.updateCartTotal(cartId?.toString() || '');
        const cart = await CartService.getCartById(cartId?.toString() || '');
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Xóa khỏi giỏ hàng thành công',
            data: cart
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.removeCartItem = removeCartItem;
const clearCart = async (req, res) => {
    try {
        const { branchId } = req.query;
        const cart = await CartService.getCartByUser(req.user?.id, branchId);
        if (cart) {
            await CartService.clearCart(cart._id?.toString() || '');
        }
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Xóa toàn bộ giỏ hàng thành công'
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.clearCart = clearCart;
//# sourceMappingURL=CartController.js.map