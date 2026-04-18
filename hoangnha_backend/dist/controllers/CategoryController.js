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
exports.deleteCategory = exports.updateCategory = exports.getCategoryById = exports.getCategories = exports.createCategory = void 0;
const constants_1 = require("../config/constants");
const CategoryService = __importStar(require("../services/CategoryService"));
const createCategory = async (req, res) => {
    try {
        const category = await CategoryService.createCategory(req.body);
        res.status(constants_1.HTTP_STATUS.CREATED).json({
            message: 'Tạo danh mục thành công',
            data: category
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.createCategory = createCategory;
const getCategories = async (req, res) => {
    try {
        const categories = await CategoryService.getAllCategories();
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Lấy danh mục thành công',
            data: categories
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.getCategories = getCategories;
const getCategoryById = async (req, res) => {
    try {
        const category = await CategoryService.getCategoryById(req.params.id);
        if (!category) {
            res.status(constants_1.HTTP_STATUS.NOT_FOUND).json({
                message: 'Danh mục không tồn tại'
            });
            return;
        }
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Lấy danh mục thành công',
            data: category
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.getCategoryById = getCategoryById;
const updateCategory = async (req, res) => {
    try {
        const category = await CategoryService.updateCategory(req.params.id, req.body);
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Cập nhật danh mục thành công',
            data: category
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.updateCategory = updateCategory;
const deleteCategory = async (req, res) => {
    try {
        await CategoryService.deleteCategory(req.params.id);
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Xóa danh mục thành công'
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.deleteCategory = deleteCategory;
//# sourceMappingURL=CategoryController.js.map