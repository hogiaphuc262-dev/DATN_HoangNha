"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppError = exports.errorHandler = void 0;
const constants_1 = require("../config/constants");
const errorHandler = (error, req, res, next) => {
    console.error('🔴 Error:', error.message);
    res.status(error.status || constants_1.HTTP_STATUS.INTERNAL_ERROR).json({
        message: error.message || 'Lỗi server',
        error: process.env.NODE_ENV === 'development' ? error : undefined
    });
};
exports.errorHandler = errorHandler;
class AppError extends Error {
    constructor(message, status) {
        super(message);
        this.message = message;
        this.status = status;
    }
}
exports.AppError = AppError;
//# sourceMappingURL=errorHandler.js.map