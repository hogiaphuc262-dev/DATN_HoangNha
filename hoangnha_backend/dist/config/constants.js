"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PAYMENT_METHOD = exports.PAYMENT_STATUS = exports.ORDER_STATUS = exports.USER_ROLES = exports.MESSAGES = exports.HTTP_STATUS = void 0;
exports.HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    INTERNAL_ERROR: 500
};
exports.MESSAGES = {
    SUCCESS: 'Thành công',
    ERROR: 'Lỗi',
    USER_EXISTS: 'Email đã được đăng ký',
    USER_NOT_FOUND: 'Người dùng không tồn tại',
    INVALID_EMAIL: 'Email không hợp lệ',
    PASSWORD_TOO_SHORT: 'Mật khẩu phải có ít nhất 6 ký tự',
    PASSWORD_MISMATCH: 'Mật khẩu không khớp',
    MISSING_FIELDS: 'Vui lòng điền đầy đủ thông tin',
    UNAUTHORIZED: 'Bạn không có quyền thực hiện hành động này',
    INVALID_TOKEN: 'Token không hợp lệ',
    TOKEN_EXPIRED: 'Token đã hết hạn',
    PRODUCT_NOT_FOUND: 'Sản phẩm không tồn tại',
    CART_EMPTY: 'Giỏ hàng trống',
    ORDER_CREATED: 'Tạo đơn hàng thành công',
    ORDER_NOT_FOUND: 'Đơn hàng không tồn tại'
};
exports.USER_ROLES = {
    ADMIN: 'admin',
    CUSTOMER: 'customer'
};
exports.ORDER_STATUS = {
    PENDING: 'pending',
    CONFIRMED: 'confirmed',
    PROCESSING: 'processing',
    SHIPPED: 'shipped',
    DELIVERED: 'delivered',
    CANCELLED: 'cancelled'
};
exports.PAYMENT_STATUS = {
    UNPAID: 'unpaid',
    PAID: 'paid',
    REFUNDED: 'refunded'
};
exports.PAYMENT_METHOD = {
    COD: 'cod',
    BANK_TRANSFER: 'bank_transfer',
    MOMO: 'momo'
};
//# sourceMappingURL=constants.js.map