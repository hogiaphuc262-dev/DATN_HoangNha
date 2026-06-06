"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.setPrimaryImage = exports.deleteProductImage = exports.updateProductImage = exports.getPrimaryImage = exports.getProductImages = exports.getProductImageById = exports.createProductImage = void 0;
const ProductImageModels_1 = __importDefault(require("../models/ProductImages/ProductImageModels"));
const createProductImage = async (imgData) => {
    return await ProductImageModels_1.default.create(imgData);
};
exports.createProductImage = createProductImage;
const getProductImageById = async (id) => {
    return await ProductImageModels_1.default.findById(id);
};
exports.getProductImageById = getProductImageById;
const getProductImages = async (productId) => {
    return await ProductImageModels_1.default.find({ product_id: productId }).sort({ display_order: 1 }).exec();
};
exports.getProductImages = getProductImages;
const getPrimaryImage = async (productId) => {
    return await ProductImageModels_1.default.findOne({ product_id: productId, is_primary: true });
};
exports.getPrimaryImage = getPrimaryImage;
const updateProductImage = async (id, data) => {
    return await ProductImageModels_1.default.findByIdAndUpdate(id, data, { new: true });
};
exports.updateProductImage = updateProductImage;
const deleteProductImage = async (id) => {
    return await ProductImageModels_1.default.findByIdAndDelete(id);
};
exports.deleteProductImage = deleteProductImage;
const setPrimaryImage = async (productId, imageId) => {
    await ProductImageModels_1.default.updateMany({ product_id: productId }, { is_primary: false });
    await ProductImageModels_1.default.findByIdAndUpdate(imageId, { is_primary: true });
};
exports.setPrimaryImage = setPrimaryImage;
//# sourceMappingURL=ProductImageService.js.map