import ProductImageModels, { IProductImage } from '../models/ProductImages/ProductImageModels';

export const createProductImage = async (imgData: Partial<IProductImage>): Promise<IProductImage> => {
  return await ProductImageModels.create(imgData);
};

export const getProductImageById = async (id: string): Promise<IProductImage | null> => {
  return await ProductImageModels.findById(id);
};

export const getProductImages = async (productId: string): Promise<IProductImage[]> => {
  return await ProductImageModels.find({ product_id: productId }).sort({ display_order: 1 }).exec();
};

export const getPrimaryImage = async (productId: string): Promise<IProductImage | null> => {
  return await ProductImageModels.findOne({ product_id: productId, is_primary: true });
};

export const updateProductImage = async (id: string, data: Partial<IProductImage>): Promise<IProductImage | null> => {
  return await ProductImageModels.findByIdAndUpdate(id, data, { new: true });
};

export const deleteProductImage = async (id: string): Promise<IProductImage | null> => {
  return await ProductImageModels.findByIdAndDelete(id);
};

export const setPrimaryImage = async (productId: string, imageId: string): Promise<void> => {
  await ProductImageModels.updateMany({ product_id: productId }, { is_primary: false });
  await ProductImageModels.findByIdAndUpdate(imageId, { is_primary: true });
};
