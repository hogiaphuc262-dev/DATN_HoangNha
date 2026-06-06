"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteOrderItem = exports.updateOrderItem = exports.getOrderItems = exports.getOrderItemById = exports.createOrderItem = void 0;
const OrderItemModels_1 = __importDefault(require("../models/Orders/OrderItemModels"));
const createOrderItem = async (itemData) => {
    return await OrderItemModels_1.default.create(itemData);
};
exports.createOrderItem = createOrderItem;
const getOrderItemById = async (id) => {
    return await OrderItemModels_1.default.findById(id).populate('product_variant_id');
};
exports.getOrderItemById = getOrderItemById;
const getOrderItems = async (orderId) => {
    return await OrderItemModels_1.default.find({ order_id: orderId }).populate('product_variant_id').exec();
};
exports.getOrderItems = getOrderItems;
const updateOrderItem = async (id, data) => {
    return await OrderItemModels_1.default.findByIdAndUpdate(id, data, { new: true });
};
exports.updateOrderItem = updateOrderItem;
const deleteOrderItem = async (id) => {
    return await OrderItemModels_1.default.findByIdAndDelete(id);
};
exports.deleteOrderItem = deleteOrderItem;
//# sourceMappingURL=OrderItemService.js.map