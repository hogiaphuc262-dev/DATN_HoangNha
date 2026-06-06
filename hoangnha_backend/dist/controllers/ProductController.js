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
exports.searchProducts = exports.deleteProduct = exports.updateProduct = exports.getProductById = exports.getProducts = exports.createProduct = void 0;
const constants_1 = require("../config/constants");
const ProductService = __importStar(require("../services/ProductService"));
const createProduct = async (req, res) => {
    try {
        const product = await ProductService.createProduct(req.body);
        res.status(constants_1.HTTP_STATUS.CREATED).json({
            message: 'Tạo sản phẩm thành công',
            data: product
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.createProduct = createProduct;
const getProducts = async (req, res) => {
    try {
        const products = await ProductService.getAllProducts();
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Lấy danh sách sản phẩm thành công',
            data: products
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.getProducts = getProducts;
const getProductById = async (req, res) => {
    try {
        const product = await ProductService.getProductById(req.params.id);
        if (!product) {
            res.status(constants_1.HTTP_STATUS.NOT_FOUND).json({
                message: 'Sản phẩm không tồn tại'
            });
            return;
        }
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Lấy sản phẩm thành công',
            data: product
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.getProductById = getProductById;
const updateProduct = async (req, res) => {
    try {
        const product = await ProductService.updateProduct(req.params.id, req.body);
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Cập nhật sản phẩm thành công',
            data: product
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.updateProduct = updateProduct;
const deleteProduct = async (req, res) => {
    try {
        await ProductService.deleteProduct(req.params.id);
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Xóa sản phẩm thành công'
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.deleteProduct = deleteProduct;
const searchProducts = async (req, res) => {
    try {
        const { keyword } = req.query;
        if (!keyword) {
            res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
                message: 'Vui lòng cung cấp từ khóa tìm kiếm'
            });
            return;
        }
        const products = await ProductService.searchProducts(keyword);
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Tìm kiếm sản phẩm thành công',
            data: products
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.searchProducts = searchProducts;
//# sourceMappingURL=ProductController.js.map