"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAddress = exports.setDefaultAddress = exports.updateAddress = exports.getDefaultAddress = exports.getUserAddresses = exports.getAddressById = exports.createAddress = void 0;
const AddressModels_1 = __importDefault(require("../models/Addresses/AddressModels"));
const createAddress = async (addressData) => {
    return await AddressModels_1.default.create(addressData);
};
exports.createAddress = createAddress;
const getAddressById = async (id) => {
    return await AddressModels_1.default.findById(id);
};
exports.getAddressById = getAddressById;
const getUserAddresses = async (userId) => {
    return await AddressModels_1.default.find({ user_id: userId }).exec();
};
exports.getUserAddresses = getUserAddresses;
const getDefaultAddress = async (userId) => {
    return await AddressModels_1.default.findOne({ user_id: userId, is_default: true });
};
exports.getDefaultAddress = getDefaultAddress;
const updateAddress = async (id, data) => {
    return await AddressModels_1.default.findByIdAndUpdate(id, data, { new: true });
};
exports.updateAddress = updateAddress;
const setDefaultAddress = async (userId, addressId) => {
    await AddressModels_1.default.updateMany({ user_id: userId }, { is_default: false });
    await AddressModels_1.default.findByIdAndUpdate(addressId, { is_default: true });
};
exports.setDefaultAddress = setDefaultAddress;
const deleteAddress = async (id) => {
    return await AddressModels_1.default.findByIdAndDelete(id);
};
exports.deleteAddress = deleteAddress;
//# sourceMappingURL=AddressService.js.map