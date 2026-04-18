"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAttributeValue = exports.updateAttributeValue = exports.getAllAttributeValues = exports.getAttributeValuesByTypeId = exports.getAttributeValueById = exports.createAttributeValue = void 0;
const AttributeValueModels_1 = __importDefault(require("../models/AttributeValues/AttributeValueModels"));
const createAttributeValue = async (valData) => {
    return await AttributeValueModels_1.default.create(valData);
};
exports.createAttributeValue = createAttributeValue;
const getAttributeValueById = async (id) => {
    return await AttributeValueModels_1.default.findById(id);
};
exports.getAttributeValueById = getAttributeValueById;
const getAttributeValuesByTypeId = async (typeId) => {
    return await AttributeValueModels_1.default.find({ attribute_type_id: typeId }).sort({ display_order: 1 }).exec();
};
exports.getAttributeValuesByTypeId = getAttributeValuesByTypeId;
const getAllAttributeValues = async () => {
    return await AttributeValueModels_1.default.find().populate('attribute_type_id').exec();
};
exports.getAllAttributeValues = getAllAttributeValues;
const updateAttributeValue = async (id, data) => {
    return await AttributeValueModels_1.default.findByIdAndUpdate(id, data, { new: true });
};
exports.updateAttributeValue = updateAttributeValue;
const deleteAttributeValue = async (id) => {
    return await AttributeValueModels_1.default.findByIdAndDelete(id);
};
exports.deleteAttributeValue = deleteAttributeValue;
//# sourceMappingURL=AttributeValueService.js.map