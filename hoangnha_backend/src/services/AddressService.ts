import AddressModels, { IAddress } from '../models/Addresses/AddressModels';

export const createAddress = async (addressData: Partial<IAddress>): Promise<IAddress> => {
  return await AddressModels.create(addressData);
};

export const getAddressById = async (id: string): Promise<IAddress | null> => {
  return await AddressModels.findById(id);
};

export const getUserAddresses = async (userId: string): Promise<IAddress[]> => {
  return await AddressModels.find({ user_id: userId }).exec();
};

export const getDefaultAddress = async (userId: string): Promise<IAddress | null> => {
  return await AddressModels.findOne({ user_id: userId, is_default: true });
};

export const updateAddress = async (id: string, data: Partial<IAddress>): Promise<IAddress | null> => {
  return await AddressModels.findByIdAndUpdate(id, data, { new: true });
};

export const setDefaultAddress = async (userId: string, addressId: string): Promise<void> => {
  await AddressModels.updateMany({ user_id: userId }, { is_default: false });
  await AddressModels.findByIdAndUpdate(addressId, { is_default: true });
};

export const deleteAddress = async (id: string): Promise<IAddress | null> => {
  return await AddressModels.findByIdAndDelete(id);
};
