"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.removePermissionFromRole = exports.addPermissionToRole = exports.deleteRole = exports.updateRole = exports.getAllRoles = exports.getRoleByName = exports.getRoleById = exports.createRole = void 0;
const RoleModels_1 = __importDefault(require("../models/Roles/RoleModels"));
const createRole = async (roleData) => {
    return await RoleModels_1.default.create(roleData);
};
exports.createRole = createRole;
const getRoleById = async (id) => {
    return await RoleModels_1.default.findById(id).populate('permissions');
};
exports.getRoleById = getRoleById;
const getRoleByName = async (name) => {
    return await RoleModels_1.default.findOne({ name }).populate('permissions');
};
exports.getRoleByName = getRoleByName;
const getAllRoles = async () => {
    return await RoleModels_1.default.find().populate('permissions').exec();
};
exports.getAllRoles = getAllRoles;
const updateRole = async (id, data) => {
    return await RoleModels_1.default.findByIdAndUpdate(id, data, { new: true }).populate('permissions');
};
exports.updateRole = updateRole;
const deleteRole = async (id) => {
    return await RoleModels_1.default.findByIdAndDelete(id);
};
exports.deleteRole = deleteRole;
const addPermissionToRole = async (roleId, permissionId) => {
    return await RoleModels_1.default.findByIdAndUpdate(roleId, { $addToSet: { permissions: permissionId } }, { new: true }).populate('permissions');
};
exports.addPermissionToRole = addPermissionToRole;
const removePermissionFromRole = async (roleId, permissionId) => {
    return await RoleModels_1.default.findByIdAndUpdate(roleId, { $pull: { permissions: permissionId } }, { new: true }).populate('permissions');
};
exports.removePermissionFromRole = removePermissionFromRole;
//# sourceMappingURL=RoleService.js.map