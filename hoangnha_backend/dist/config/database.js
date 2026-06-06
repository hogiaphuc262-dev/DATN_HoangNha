"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.disconnectDB = exports.connectDB = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const MONGO_DB = process.env.MONGO_DB || 'mongodb://localhost:27017/hoangnha_backend';
const connectDB = async () => {
    try {
        await mongoose_1.default.connect(MONGO_DB);
        console.log('✅ Kết nối MongoDB thành công');
    }
    catch (error) {
        console.error('❌ Lỗi kết nối MongoDB:', error);
        process.exit(1);
    }
};
exports.connectDB = connectDB;
const disconnectDB = async () => {
    try {
        await mongoose_1.default.disconnect();
        console.log('✅ Ngắt kết nối MongoDB thành công');
    }
    catch (error) {
        console.error('❌ Lỗi ngắt kết nối MongoDB:', error);
    }
};
exports.disconnectDB = disconnectDB;
//# sourceMappingURL=database.js.map