import PermissionModels, { IPermission } from '../models/Permissions/PermissionModels';

export const createPermission = async (permData: Partial<IPermission>): Promise<IPermission> => {
  return await PermissionModels.create(permData);
};

export const getPermissionById = async (id: string): Promise<IPermission | null> => {
  return await PermissionModels.findById(id);
};

export const getPermissionsByResource = async (resource: string): Promise<IPermission[]> => {
  return await PermissionModels.find({ resource }).exec();
};

export const getAllPermissions = async (): Promise<IPermission[]> => {
  return await PermissionModels.find().exec();
};

export const updatePermission = async (id: string, data: Partial<IPermission>): Promise<IPermission | null> => {
  return await PermissionModels.findByIdAndUpdate(id, data, { new: true });
};

export const deletePermission = async (id: string): Promise<IPermission | null> => {
  return await PermissionModels.findByIdAndDelete(id);
};
