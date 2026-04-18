"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const UserRouter_1 = __importDefault(require("./UserRouter"));
const ProductRouter_1 = __importDefault(require("./ProductRouter"));
const CategoryRouter_1 = __importDefault(require("./CategoryRouter"));
const CartRouter_1 = __importDefault(require("./CartRouter"));
const OrderRouter_1 = __importDefault(require("./OrderRouter"));
const ReviewRouter_1 = __importDefault(require("./ReviewRouter"));
const routes = (app) => {
    app.use('/api/user', UserRouter_1.default);
    app.use('/api/product', ProductRouter_1.default);
    app.use('/api/category', CategoryRouter_1.default);
    app.use('/api/cart', CartRouter_1.default);
    app.use('/api/order', OrderRouter_1.default);
    app.use('/api/review', ReviewRouter_1.default);
};
exports.default = routes;
//# sourceMappingURL=index.js.map