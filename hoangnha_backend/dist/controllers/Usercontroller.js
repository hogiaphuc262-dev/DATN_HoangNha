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
exports.createUser = exports.updateProfile = exports.getProfile = exports.login = exports.register = void 0;
const constants_1 = require("../config/constants");
const UserService = __importStar(require("../services/UserService"));
const validationMiddleware_1 = require("../middlewares/validationMiddleware");
const register = async (req, res) => {
    try {
        const { name, email, password, confirmPassword, phone } = req.body;
        if (!(0, validationMiddleware_1.validateRequired)(name, email, password, confirmPassword, phone)) {
            res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
                message: constants_1.MESSAGES.MISSING_FIELDS
            });
            return;
        }
        if (!(0, validationMiddleware_1.validateEmail)(email)) {
            res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
                message: constants_1.MESSAGES.INVALID_EMAIL
            });
            return;
        }
        if (!(0, validationMiddleware_1.validatePassword)(password)) {
            res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
                message: constants_1.MESSAGES.PASSWORD_TOO_SHORT
            });
            return;
        }
        if (password !== confirmPassword) {
            res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
                message: constants_1.MESSAGES.PASSWORD_MISMATCH
            });
            return;
        }
        const user = await UserService.createUser({ full_name: name, email, password, phone });
        res.status(constants_1.HTTP_STATUS.CREATED).json({
            message: 'Đăng ký thành công',
            data: user
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.register = register;
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!(0, validationMiddleware_1.validateRequired)(email, password)) {
            res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
                message: constants_1.MESSAGES.MISSING_FIELDS
            });
            return;
        }
        const result = await UserService.loginUser(email, password);
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Đăng nhập thành công',
            data: result
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.login = login;
const getProfile = async (req, res) => {
    try {
        const user = await UserService.getUserById(req.user?.id);
        if (!user) {
            res.status(constants_1.HTTP_STATUS.NOT_FOUND).json({
                message: constants_1.MESSAGES.USER_NOT_FOUND
            });
            return;
        }
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Lấy thông tin thành công',
            data: user
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.getProfile = getProfile;
const updateProfile = async (req, res) => {
    try {
        const { full_name, phone, avatar_url } = req.body;
        const user = await UserService.updateUser(req.user?.id, {
            full_name,
            phone,
            avatar_url
        });
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Cập nhật thông tin thành công',
            data: user
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.updateProfile = updateProfile;
exports.createUser = exports.register;
//# sourceMappingURL=Usercontroller.js.map