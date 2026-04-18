import AttributeTypeModels, { IAttributeType } from '../models/AttributeTypes/AttributeTypeModels';

export const createAttributeType = async (attrData: Partial<IAttributeType>): Promise<IAttributeType> => {
  return await AttributeTypeModels.create(attrData);
};

export const getAttributeTypeById = async (id: string): Promise<IAttributeType | null> => {
  return await AttributeTypeModels.findById(id);
};

export const getAttributeTypeByCode = async (code: string): Promise<IAttributeType | null> => {
  return await AttributeTypeModels.findOne({ code });
};

export const getAllAttributeTypes = async (): Promise<IAttributeType[]> => {
  return await AttributeTypeModels.find().sort({ display_order: 1 }).exec();
};

export const getVisibleAttributeTypes = async (): Promise<IAttributeType[]> => {
  return await AttributeTypeModels.find({ is_visible_on_product: true }).sort({ display_order: 1 }).exec();
};

export const updateAttributeType = async (id: string, data: Partial<IAttributeType>): Promise<IAttributeType | null> => {
  return await AttributeTypeModels.findByIdAndUpdate(id, data, { new: true });
};

export const deleteAttributeType = async (id: string): Promise<IAttributeType | null> => {
  return await AttributeTypeModels.findByIdAndDelete(id);
};
