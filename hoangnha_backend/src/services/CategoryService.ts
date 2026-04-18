import CategoryModels, { ICategory } from '../models/Categories/CategoryModels';

export const createCategory = async (catData: Partial<ICategory>): Promise<ICategory> => {
  return await CategoryModels.create(catData);
};

export const getCategoryById = async (id: string): Promise<ICategory | null> => {
  return await CategoryModels.findById(id);
};

export const getCategoryBySlug = async (slug: string): Promise<ICategory | null> => {
  return await CategoryModels.findOne({ slug });
};

export const getAllCategories = async (): Promise<ICategory[]> => {
  return await CategoryModels.find({ is_active: true }).sort({ display_order: 1 }).exec();
};

export const getSubcategories = async (parentId: string): Promise<ICategory[]> => {
  return await CategoryModels.find({ parent_id: parentId, is_active: true }).sort({ display_order: 1 }).exec();
};

export const updateCategory = async (id: string, data: Partial<ICategory>): Promise<ICategory | null> => {
  return await CategoryModels.findByIdAndUpdate(id, data, { new: true });
};

export const deleteCategory = async (id: string): Promise<ICategory | null> => {
  return await CategoryModels.findByIdAndDelete(id);
};
