"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateUser = exports.getUserById = exports.loginUser = exports.createUser = void 0;
const UserModels_1 = __importDefault(require("../models/Users/UserModels"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const createUser = async (userData) => {
    const existUser = await UserModels_1.default.findOne({ email: userData.email });
    if (existUser) {
        throw new Error('Email đã được đăng ký');
    }
    const passHash = await bcrypt_1.default.hash(userData.password, 10);
    const user = await UserModels_1.default.create({
        email: userData.email,
        password_hash: passHash,
        full_name: userData.full_name,
        phone: userData.phone
    });
    return user;
};
exports.createUser = createUser;
const loginUser = async (email, password) => {
    const user = await UserModels_1.default.findOne({ email });
    if (!user) {
        throw new Error('Email hoặc mật khẩu không chính xác');
    }
    const isPassword = await bcrypt_1.default.compare(password, user.password_hash);
    if (!isPassword) {
        throw new Error('Email hoặc mật khẩu không chính xác');
    }
    const token = jsonwebtoken_1.default.sign({ id: user._id, email: user.email, roles: user.roles }, process.env.JWT_SECRET || 'your-secret-key', { expiresIn: '7d' });
    return { token, user };
};
exports.loginUser = loginUser;
const getUserById = async (id) => {
    return await UserModels_1.default.findById(id).select('-password_hash');
};
exports.getUserById = getUserById;
const updateUser = async (id, userData) => {
    return await UserModels_1.default.findByIdAndUpdate(id, userData, { new: true }).select('-password');
};
exports.updateUser = updateUser;
//# sourceMappingURL=UserService.js.map