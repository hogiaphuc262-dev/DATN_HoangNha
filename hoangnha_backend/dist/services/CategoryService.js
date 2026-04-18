"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCategory = exports.updateCategory = exports.getSubcategories = exports.getAllCategories = exports.getCategoryBySlug = exports.getCategoryById = exports.createCategory = void 0;
const CategoryModels_1 = __importDefault(require("../models/Categories/CategoryModels"));
const createCategory = async (catData) => {
    return await CategoryModels_1.default.create(catData);
};
exports.createCategory = createCategory;
const getCategoryById = async (id) => {
    return await CategoryModels_1.default.findById(id);
};
exports.getCategoryById = getCategoryById;
const getCategoryBySlug = async (slug) => {
    return await CategoryModels_1.default.findOne({ slug });
};
exports.getCategoryBySlug = getCategoryBySlug;
const getAllCategories = async () => {
    return await CategoryModels_1.default.find({ is_active: true }).sort({ display_order: 1 }).exec();
};
exports.getAllCategories = getAllCategories;
const getSubcategories = async (parentId) => {
    return await CategoryModels_1.default.find({ parent_id: parentId, is_active: true }).sort({ display_order: 1 }).exec();
};
exports.getSubcategories = getSubcategories;
const updateCategory = async (id, data) => {
    return await CategoryModels_1.default.findByIdAndUpdate(id, data, { new: true });
};
exports.updateCategory = updateCategory;
const deleteCategory = async (id) => {
    return await CategoryModels_1.default.findByIdAndDelete(id);
};
exports.deleteCategory = deleteCategory;
//# sourceMappingURL=CategoryService.js.map