"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateUrl = exports.validateNumber = exports.validateString = exports.validateRequired = exports.validatePhone = exports.validatePassword = exports.validateEmail = void 0;
const validateEmail = (email) => {
    const regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    return regex.test(email);
};
exports.validateEmail = validateEmail;
const validatePassword = (password) => {
    return password.length >= 6;
};
exports.validatePassword = validatePassword;
const validatePhone = (phone) => {
    return /^(\+84|0)(3|5|7|8|9)\d{8}$/.test(phone);
};
exports.validatePhone = validatePhone;
const validateRequired = (...fields) => {
    return fields.every(field => field !== undefined && field !== null && field !== '');
};
exports.validateRequired = validateRequired;
const validateString = (value, minLength = 1, maxLength = 255) => {
    if (typeof value !== 'string')
        return false;
    return value.length >= minLength && value.length <= maxLength;
};
exports.validateString = validateString;
const validateNumber = (value, min = 0, max = Infinity) => {
    if (typeof value !== 'number')
        return false;
    return value >= min && value <= max;
};
exports.validateNumber = validateNumber;
const validateUrl = (url) => {
    try {
        new URL(url);
        return true;
    }
    catch {
        return false;
    }
};
exports.validateUrl = validateUrl;
//# sourceMappingURL=validators.js.map