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
const orderSchema = new mongoose_1.Schema({
    branch_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Company',
        required: true
    },
    code: { type: String, required: true, unique: true },
    customer_id: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Customer' },
    user_id: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User' },
    guest_email: String,
    guest_phone: String,
    shipping_address: {
        full_name: { type: String, required: true },
        phone: { type: String, required: true },
        address_line: { type: String, required: true },
        city: { type: String, required: true },
        district: { type: String, required: true },
        ward: { type: String, required: true }
    },
    items: [{ type: mongoose_1.Schema.Types.ObjectId, ref: 'OrderItem' }],
    subtotal: { type: Number, required: true, min: 0 },
    shipping_fee: { type: Number, default: 0, min: 0 },
    discount_amount: { type: Number, default: 0, min: 0 },
    total_amount: { type: Number, required: true, min: 0 },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'shipping', 'delivered', 'cancelled', 'returned'],
        default: 'pending'
    },
    payment_status: {
        type: String,
        enum: ['unpaid', 'paid', 'partial', 'refunded'],
        default: 'unpaid'
    },
    payment_method: {
        type: String,
        enum: ['cod', 'bank_transfer', 'credit_card', 'wallet'],
        default: 'cod'
    },
    payment_date: Date,
    notes: String
}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });
orderSchema.index({ branch_id: 1, code: 1 }, { unique: true });
exports.default = mongoose_1.default.model('Order', orderSchema);
//# sourceMappingURL=OderModels.js.map