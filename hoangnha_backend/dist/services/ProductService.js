"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProductsByBrand = exports.deleteProduct = exports.updateProduct = exports.getAllProducts = exports.searchProducts = exports.getProductsByCategoryId = exports.getProductBySlug = exports.getProductById = exports.createProduct = void 0;
const ProductsModels_1 = __importDefault(require("../models/Products/ProductsModels"));
const createProduct = async (prodData) => {
    return await ProductsModels_1.default.create(prodData);
};
exports.createProduct = createProduct;
const getProductById = async (id) => {
    return await ProductsModels_1.default.findById(id).populate('category_id');
};
exports.getProductById = getProductById;
const getProductBySlug = async (slug) => {
    return await ProductsModels_1.default.findOne({ slug }).populate('category_id');
};
exports.getProductBySlug = getProductBySlug;
const getProductsByCategoryId = async (categoryId, limit) => {
    let query = ProductsModels_1.default.find({ category_id: categoryId, is_active: true });
    if (limit)
        query = query.limit(limit);
    return await query.exec();
};
exports.getProductsByCategoryId = getProductsByCategoryId;
const searchProducts = async (keyword, limit = 20) => {
    return await ProductsModels_1.default.find({
        $or: [
            { name: { $regex: keyword, $options: 'i' } },
            { description: { $regex: keyword, $options: 'i' } }
        ],
        is_active: true
    }).limit(limit).exec();
};
exports.searchProducts = searchProducts;
const getAllProducts = async (limit) => {
    let query = ProductsModels_1.default.find({ is_active: true });
    if (limit)
        query = query.limit(limit);
    return await query.exec();
};
exports.getAllProducts = getAllProducts;
const updateProduct = async (id, data) => {
    return await ProductsModels_1.default.findByIdAndUpdate(id, data, { new: true });
};
exports.updateProduct = updateProduct;
const deleteProduct = async (id) => {
    return await ProductsModels_1.default.findByIdAndDelete(id);
};
exports.deleteProduct = deleteProduct;
const getProductsByBrand = async (brand, limit) => {
    let query = ProductsModels_1.default.find({ brand, is_active: true });
    if (limit)
        query = query.limit(limit);
    return await query.exec();
};
exports.getProductsByBrand = getProductsByBrand;
//# sourceMappingURL=ProductService.js.map