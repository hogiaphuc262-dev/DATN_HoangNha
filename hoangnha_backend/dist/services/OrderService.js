"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getOrderStatistics = exports.deleteOrder = exports.updateOrder = exports.updateOrderStatus = exports.getOrdersByStatus = exports.getOrdersByUser = exports.getOrdersByCustomer = exports.getOrdersByBranch = exports.getOrderByCode = exports.getOrderById = exports.createOrder = void 0;
const OderModels_1 = __importDefault(require("../models/Orders/OderModels"));
const OrderItemModels_1 = __importDefault(require("../models/Orders/OrderItemModels"));
const OrderStatusLogModels_1 = __importDefault(require("../models/Orders/OrderStatusLogModels"));
const createOrder = async (orderData) => {
    return await OderModels_1.default.create(orderData);
};
exports.createOrder = createOrder;
const getOrderById = async (id) => {
    return await OderModels_1.default.findById(id).populate('items').populate('customer_id').populate('user_id');
};
exports.getOrderById = getOrderById;
const getOrderByCode = async (code) => {
    return await OderModels_1.default.findOne({ code }).populate('items');
};
exports.getOrderByCode = getOrderByCode;
const getOrdersByBranch = async (branchId, limit = 50) => {
    return await OderModels_1.default.find({ branch_id: branchId })
        .sort({ created_at: -1 })
        .limit(limit)
        .exec();
};
exports.getOrdersByBranch = getOrdersByBranch;
const getOrdersByCustomer = async (customerId) => {
    return await OderModels_1.default.find({ customer_id: customerId }).sort({ created_at: -1 }).exec();
};
exports.getOrdersByCustomer = getOrdersByCustomer;
const getOrdersByUser = async (userId) => {
    return await OderModels_1.default.find({ user_id: userId }).sort({ created_at: -1 }).exec();
};
exports.getOrdersByUser = getOrdersByUser;
const getOrdersByStatus = async (branchId, status) => {
    return await OderModels_1.default.find({ branch_id: branchId, status }).exec();
};
exports.getOrdersByStatus = getOrdersByStatus;
const updateOrderStatus = async (orderId, status, changedBy, notes) => {
    await OderModels_1.default.findByIdAndUpdate(orderId, { status });
    await OrderStatusLogModels_1.default.create({
        order_id: orderId,
        status,
        changed_by: changedBy,
        notes
    });
};
exports.updateOrderStatus = updateOrderStatus;
const updateOrder = async (id, data) => {
    return await OderModels_1.default.findByIdAndUpdate(id, data, { new: true });
};
exports.updateOrder = updateOrder;
const deleteOrder = async (id) => {
    await OrderItemModels_1.default.deleteMany({ order_id: id });
    await OrderStatusLogModels_1.default.deleteMany({ order_id: id });
    return await OderModels_1.default.findByIdAndDelete(id);
};
exports.deleteOrder = deleteOrder;
const getOrderStatistics = async (branchId) => {
    const orders = await OderModels_1.default.find({ branch_id: branchId });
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
exports.getOrderStatistics = getOrderStatistics;
//# sourceMappingURL=OrderService.js.map