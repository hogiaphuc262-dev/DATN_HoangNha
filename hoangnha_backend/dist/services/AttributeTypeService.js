"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAttributeType = exports.updateAttributeType = exports.getVisibleAttributeTypes = exports.getAllAttributeTypes = exports.getAttributeTypeByCode = exports.getAttributeTypeById = exports.createAttributeType = void 0;
const AttributeTypeModels_1 = __importDefault(require("../models/AttributeTypes/AttributeTypeModels"));
const createAttributeType = async (attrData) => {
    return await AttributeTypeModels_1.default.create(attrData);
};
exports.createAttributeType = createAttributeType;
const getAttributeTypeById = async (id) => {
    return await AttributeTypeModels_1.default.findById(id);
};
exports.getAttributeTypeById = getAttributeTypeById;
const getAttributeTypeByCode = async (code) => {
    return await AttributeTypeModels_1.default.findOne({ code });
};
exports.getAttributeTypeByCode = getAttributeTypeByCode;
const getAllAttributeTypes = async () => {
    return await AttributeTypeModels_1.default.find().sort({ display_order: 1 }).exec();
};
exports.getAllAttributeTypes = getAllAttributeTypes;
const getVisibleAttributeTypes = async () => {
    return await AttributeTypeModels_1.default.find({ is_visible_on_product: true }).sort({ display_order: 1 }).exec();
};
exports.getVisibleAttributeTypes = getVisibleAttributeTypes;
const updateAttributeType = async (id, data) => {
    return await AttributeTypeModels_1.default.findByIdAndUpdate(id, data, { new: true });
};
exports.updateAttributeType = updateAttributeType;
const deleteAttributeType = async (id) => {
    return await AttributeTypeModels_1.default.findByIdAndDelete(id);
};
exports.deleteAttributeType = deleteAttributeType;
//# sourceMappingURL=AttributeTypeService.js.map