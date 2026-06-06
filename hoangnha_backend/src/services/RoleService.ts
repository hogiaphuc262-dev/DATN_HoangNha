import RoleModels, { IRole } from '../models/Roles/RoleModels';

export const createRole = async (roleData: Partial<IRole>): Promise<IRole> => {
  return await RoleModels.create(roleData);
};

export const getRoleById = async (id: string): Promise<IRole | null> => {
  return await RoleModels.findById(id).populate('permissions');
};

export const getRoleByName = async (name: string): Promise<IRole | null> => {
  return await RoleModels.findOne({ name }).populate('permissions');
};

export const getAllRoles = async (): Promise<IRole[]> => {
  return await RoleModels.find().populate('permissions').exec();
};

export const updateRole = async (id: string, data: Partial<IRole>): Promise<IRole | null> => {
  return await RoleModels.findByIdAndUpdate(id, data, { new: true }).populate('permissions');
};

export const deleteRole = async (id: string): Promise<IRole | null> => {
  return await RoleModels.findByIdAndDelete(id);
};

export const addPermissionToRole = async (roleId: string, permissionId: string): Promise<IRole | null> => {
  return await RoleModels.findByIdAndUpdate(
    roleId,
    { $addToSet: { permissions: permissionId } },
    { new: true }
  ).populate('permissions');
};

export const removePermissionFromRole = async (roleId: string, permissionId: string): Promise<IRole | null> => {
  return await RoleModels.findByIdAndUpdate(
    roleId,
    { $pull: { permissions: permissionId } },
    { new: true }
  ).populate('permissions');
};
