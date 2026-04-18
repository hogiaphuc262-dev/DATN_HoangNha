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
const mongoose_1 = __importStar(require("mongoose"));
const constants_1 = require("../../config/constants");
const orderSchema = new mongoose_1.Schema({
    customerId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    items: [
        {
            productId: {
                type: mongoose_1.Schema.Types.ObjectId,
                ref: 'Product',
                required: true
            },
            quantity: {
                type: Number,
                required: true,
                min: 1
            },
            size: String,
            color: String,
            price: {
                type: Number,
                required: true
            },
            subtotal: {
                type: Number,
                required: true
            }
        }
    ],
    customerName: {
        type: String,
        required: true
    },
    customerEmail: {
        type: String,
        required: true
    },
    customerPhone: {
        type: String,
        required: true
    },
    deliveryAddress: {
        type: String,
        required: true
    },
    subtotal: {
        type: Number,
        required: true
    },
    discount: {
        type: Number,
        default: 0
    },
    shippingFee: {
        type: Number,
        default: 30000
    },
    total: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: [
            constants_1.ORDER_STATUS.PENDING,
            constants_1.ORDER_STATUS.CONFIRMED,
            constants_1.ORDER_STATUS.PROCESSING,
            constants_1.ORDER_STATUS.SHIPPED,
            constants_1.ORDER_STATUS.DELIVERED,
            constants_1.ORDER_STATUS.CANCELLED
        ],
        default: constants_1.ORDER_STATUS.PENDING
    },
    paymentStatus: {
        type: String,
        enum: [constants_1.PAYMENT_STATUS.UNPAID, constants_1.PAYMENT_STATUS.PAID, constants_1.PAYMENT_STATUS.REFUNDED],
        default: constants_1.PAYMENT_STATUS.UNPAID
    },
    paymentMethod: {
        type: String,
        enum: [constants_1.PAYMENT_METHOD.COD, constants_1.PAYMENT_METHOD.BANK_TRANSFER, constants_1.PAYMENT_METHOD.MOMO],
        required: true
    },
    notes: String,
    trackingNumber: String
}, { timestamps: true });
const OrderModels = mongoose_1.default.model('Order', orderSchema);
exports.default = OrderModels;
//# sourceMappingURL=OderModels.js.map