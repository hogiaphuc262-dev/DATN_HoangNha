"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLatestStatus = exports.getOrderStatusLogs = exports.getStatusLogById = exports.createStatusLog = void 0;
const OrderStatusLogModels_1 = __importDefault(require("../models/Orders/OrderStatusLogModels"));
const createStatusLog = async (logData) => {
    return await OrderStatusLogModels_1.default.create(logData);
};
exports.createStatusLog = createStatusLog;
const getStatusLogById = async (id) => {
    return await OrderStatusLogModels_1.default.findById(id).populate('changed_by');
};
exports.getStatusLogById = getStatusLogById;
const getOrderStatusLogs = async (orderId) => {
    return await OrderStatusLogModels_1.default.find({ order_id: orderId }).populate('changed_by').sort({ created_at: 1 }).exec();
};
exports.getOrderStatusLogs = getOrderStatusLogs;
const getLatestStatus = async (orderId) => {
    return await OrderStatusLogModels_1.default.findOne({ order_id: orderId }).sort({ created_at: -1 }).populate('changed_by');
};
exports.getLatestStatus = getLatestStatus;
//# sourceMappingURL=OrderStatusLogService.js.map