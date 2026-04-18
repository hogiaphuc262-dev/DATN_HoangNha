"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validationMiddleware = exports.validateRequired = exports.validatePassword = exports.validateEmail = void 0;
const validateEmail = (email) => {
    const reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    return reg.test(email);
};
exports.validateEmail = validateEmail;
const validatePassword = (password) => {
    return password.length >= 6;
};
exports.validatePassword = validatePassword;
const validateRequired = (...fields) => {
    return fields.every(field => field !== undefined && field !== null && field !== '');
};
exports.validateRequired = validateRequired;
const validationMiddleware = (req, res, next) => {
    // Có thể mở rộng sau
    next();
};
exports.validationMiddleware = validationMiddleware;
//# sourceMappingURL=validationMiddleware.js.map