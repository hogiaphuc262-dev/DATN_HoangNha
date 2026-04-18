"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getVariantsByProductId = exports.deleteProductVariant = exports.updateProductVariant = exports.getProductVariants = exports.getVariantsBySku = exports.getProductVariantById = exports.createProductVariant = void 0;
const ProductVariantModels_1 = __importDefault(require("../models/ProductVariants/ProductVariantModels"));
const createProductVariant = async (varData) => {
    return await ProductVariantModels_1.default.create(varData);
};
exports.createProductVariant = createProductVariant;
const getProductVariantById = async (id) => {
    return await ProductVariantModels_1.default.findById(id).populate('product_id');
};
exports.getProductVariantById = getProductVariantById;
const getVariantsBySku = async (sku) => {
    return await ProductVariantModels_1.default.findOne({ sku });
};
exports.getVariantsBySku = getVariantsBySku;
const getProductVariants = async (productId) => {
    return await ProductVariantModels_1.default.find({ product_id: productId, is_active: true }).exec();
};
exports.getProductVariants = getProductVariants;
const updateProductVariant = async (id, data) => {
    return await ProductVariantModels_1.default.findByIdAndUpdate(id, data, { new: true });
};
exports.updateProductVariant = updateProductVariant;
const deleteProductVariant = async (id) => {
    return await ProductVariantModels_1.default.findByIdAndDelete(id);
};
exports.deleteProductVariant = deleteProductVariant;
const getVariantsByProductId = async (productId) => {
    return await ProductVariantModels_1.default.find({ product_id: productId }).exec();
};
exports.getVariantsByProductId = getVariantsByProductId;
//# sourceMappingURL=ProductVariantService.js.map