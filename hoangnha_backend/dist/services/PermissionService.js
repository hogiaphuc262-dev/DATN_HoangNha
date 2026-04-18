"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deletePermission = exports.updatePermission = exports.getAllPermissions = exports.getPermissionsByResource = exports.getPermissionById = exports.createPermission = void 0;
const PermissionModels_1 = __importDefault(require("../models/Permissions/PermissionModels"));
const createPermission = async (permData) => {
    return await PermissionModels_1.default.create(permData);
};
exports.createPermission = createPermission;
const getPermissionById = async (id) => {
    return await PermissionModels_1.default.findById(id);
};
exports.getPermissionById = getPermissionById;
const getPermissionsByResource = async (resource) => {
    return await PermissionModels_1.default.find({ resource }).exec();
};
exports.getPermissionsByResource = getPermissionsByResource;
const getAllPermissions = async () => {
    return await PermissionModels_1.default.find().exec();
};
exports.getAllPermissions = getAllPermissions;
const updatePermission = async (id, data) => {
    return await PermissionModels_1.default.findByIdAndUpdate(id, data, { new: true });
};
exports.updatePermission = updatePermission;
const deletePermission = async (id) => {
    return await PermissionModels_1.default.findByIdAndDelete(id);
};
exports.deletePermission = deletePermission;
//# sourceMappingURL=PermissionService.js.map