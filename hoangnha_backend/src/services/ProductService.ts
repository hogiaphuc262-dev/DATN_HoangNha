import ProductModels, { IProduct } from '../models/Products/ProductsModels';

export const createProduct = async (prodData: Partial<IProduct>): Promise<IProduct> => {
  return await ProductModels.create(prodData);
};

export const getProductById = async (id: string): Promise<IProduct | null> => {
  return await ProductModels.findById(id).populate('category_id');
};

export const getProductBySlug = async (slug: string): Promise<IProduct | null> => {
  return await ProductModels.findOne({ slug }).populate('category_id');
};

export const getProductsByCategoryId = async (categoryId: string, limit?: number): Promise<IProduct[]> => {
  let query = ProductModels.find({ category_id: categoryId, is_active: true });
  if (limit) query = query.limit(limit);
  return await query.exec();
};

export const searchProducts = async (keyword: string, limit: number = 20): Promise<IProduct[]> => {
  return await ProductModels.find({
    $or: [
      { name: { $regex: keyword, $options: 'i' } },
      { description: { $regex: keyword, $options: 'i' } }
    ],
    is_active: true
  }).limit(limit).exec();
};

export const getAllProducts = async (limit?: number): Promise<IProduct[]> => {
  let query = ProductModels.find({ is_active: true });
  if (limit) query = query.limit(limit);
  return await query.exec();
};

export const updateProduct = async (id: string, data: Partial<IProduct>): Promise<IProduct | null> => {
  return await ProductModels.findByIdAndUpdate(id, data, { new: true });
};

export const deleteProduct = async (id: string): Promise<IProduct | null> => {
  return await ProductModels.findByIdAndDelete(id);
};

export const getProductsByBrand = async (brand: string, limit?: number): Promise<IProduct[]> => {
  let query = ProductModels.find({ brand, is_active: true });
  if (limit) query = query.limit(limit);
  return await query.exec();
};
