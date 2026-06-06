"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginatedResponse = exports.errorResponse = exports.successResponse = void 0;
const successResponse = (data, message = 'Thành công') => {
    return {
        message,
        data
    };
};
exports.successResponse = successResponse;
const errorResponse = (message, error) => {
    return {
        message,
        error
    };
};
exports.errorResponse = errorResponse;
const paginatedResponse = (data, total, page, limit, message = 'Thành công') => {
    return {
        message,
        data,
        pagination: {
            total,
            page,
            limit,
            pages: Math.ceil(total / limit)
        }
    };
};
exports.paginatedResponse = paginatedResponse;
//# sourceMappingURL=responses.js.map