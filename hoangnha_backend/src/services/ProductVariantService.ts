import ProductVariantModels, { IProductVariant } from '../models/ProductVariants/ProductVariantModels';

export const createProductVariant = async (varData: Partial<IProductVariant>): Promise<IProductVariant> => {
  return await ProductVariantModels.create(varData);
};

export const getProductVariantById = async (id: string): Promise<IProductVariant | null> => {
  return await ProductVariantModels.findById(id).populate('product_id');
};

export const getVariantsBySku = async (sku: string): Promise<IProductVariant | null> => {
  return await ProductVariantModels.findOne({ sku });
};

export const getProductVariants = async (productId: string): Promise<IProductVariant[]> => {
  return await ProductVariantModels.find({ product_id: productId, is_active: true }).exec();
};

export const updateProductVariant = async (id: string, data: Partial<IProductVariant>): Promise<IProductVariant | null> => {
  return await ProductVariantModels.findByIdAndUpdate(id, data, { new: true });
};

export const deleteProductVariant = async (id: string): Promise<IProductVariant | null> => {
  return await ProductVariantModels.findByIdAndDelete(id);
};

export const getVariantsByProductId = async (productId: string): Promise<IProductVariant[]> => {
  return await ProductVariantModels.find({ product_id: productId }).exec();
};
