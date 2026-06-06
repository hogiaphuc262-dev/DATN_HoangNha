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
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelOrder = exports.updatePaymentStatus = exports.updateOrderStatus = exports.getOrderById = exports.getOrders = exports.createOrder = void 0;
const constants_1 = require("../config/constants");
const OrderService = __importStar(require("../services/OrderService"));
const createOrder = async (req, res) => {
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
        res.status(constants_1.HTTP_STATUS.CREATED).json({
            message: 'Tạo đơn hàng thành công',
            data: order
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.createOrder = createOrder;
const getOrders = async (req, res) => {
    try {
        const orders = await OrderService.getOrdersByUser(req.user?.id);
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Lấy danh sách đơn hàng thành công',
            data: orders
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.getOrders = getOrders;
const getOrderById = async (req, res) => {
    try {
        const order = await OrderService.getOrderById(req.params.id);
        if (!order) {
            res.status(constants_1.HTTP_STATUS.NOT_FOUND).json({
                message: 'Đơn hàng không tồn tại'
            });
            return;
        }
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Lấy chi tiết đơn hàng thành công',
            data: order
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.getOrderById = getOrderById;
const updateOrderStatus = async (req, res) => {
    try {
        const { status, notes } = req.body;
        const authRequest = req;
        await OrderService.updateOrderStatus(req.params.id, status, authRequest.user?.id, notes);
        const order = await OrderService.getOrderById(req.params.id);
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Cập nhật trạng thái đơn hàng thành công',
            data: order
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.updateOrderStatus = updateOrderStatus;
const updatePaymentStatus = async (req, res) => {
    try {
        const { paymentStatus } = req.body;
        const order = await OrderService.updateOrder(req.params.id, { payment_status: paymentStatus });
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Cập nhật trạng thái thanh toán thành công',
            data: order
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.updatePaymentStatus = updatePaymentStatus;
const cancelOrder = async (req, res) => {
    try {
        const order = await OrderService.updateOrder(req.params.id, { status: 'cancelled', payment_status: 'refunded' });
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Hủy đơn hàng thành công',
            data: order
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.cancelOrder = cancelOrder;
//# sourceMappingURL=OrderController.js.map