import CustomerModels, { ICustomer } from '../models/Customers/CustomerModels';

export const createCustomer = async (custData: Partial<ICustomer>): Promise<ICustomer> => {
  return await CustomerModels.create(custData);
};

export const getCustomerById = async (id: string): Promise<ICustomer | null> => {
  return await CustomerModels.findById(id).populate('user_id');
};

export const getCustomerByPhone = async (phone: string): Promise<ICustomer | null> => {
  return await CustomerModels.findOne({ phone });
};

export const getCustomerByEmail = async (email: string): Promise<ICustomer | null> => {
  return await CustomerModels.findOne({ email });
};

export const getAllCustomers = async (limit?: number): Promise<ICustomer[]> => {
  let query = CustomerModels.find();
  if (limit) query = query.limit(limit);
  return await query.exec();
};

export const updateCustomer = async (id: string, data: Partial<ICustomer>): Promise<ICustomer | null> => {
  return await CustomerModels.findByIdAndUpdate(id, data, { new: true });
};

export const deleteCustomer = async (id: string): Promise<ICustomer | null> => {
  return await CustomerModels.findByIdAndDelete(id);
};
