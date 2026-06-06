import AttributeValueModels, { IAttributeValue } from '../models/AttributeValues/AttributeValueModels';

export const createAttributeValue = async (valData: Partial<IAttributeValue>): Promise<IAttributeValue> => {
  return await AttributeValueModels.create(valData);
};

export const getAttributeValueById = async (id: string): Promise<IAttributeValue | null> => {
  return await AttributeValueModels.findById(id);
};

export const getAttributeValuesByTypeId = async (typeId: string): Promise<IAttributeValue[]> => {
  return await AttributeValueModels.find({ attribute_type_id: typeId }).sort({ display_order: 1 }).exec();
};

export const getAllAttributeValues = async (): Promise<IAttributeValue[]> => {
  return await AttributeValueModels.find().populate('attribute_type_id').exec();
};

export const updateAttributeValue = async (id: string, data: Partial<IAttributeValue>): Promise<IAttributeValue | null> => {
  return await AttributeValueModels.findByIdAndUpdate(id, data, { new: true });
};

export const deleteAttributeValue = async (id: string): Promise<IAttributeValue | null> => {
  return await AttributeValueModels.findByIdAndDelete(id);
};
