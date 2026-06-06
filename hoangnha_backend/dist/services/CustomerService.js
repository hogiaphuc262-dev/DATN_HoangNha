"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCustomer = exports.updateCustomer = exports.getAllCustomers = exports.getCustomerByEmail = exports.getCustomerByPhone = exports.getCustomerById = exports.createCustomer = void 0;
const CustomerModels_1 = __importDefault(require("../models/Customers/CustomerModels"));
const createCustomer = async (custData) => {
    return await CustomerModels_1.default.create(custData);
};
exports.createCustomer = createCustomer;
const getCustomerById = async (id) => {
    return await CustomerModels_1.default.findById(id).populate('user_id');
};
exports.getCustomerById = getCustomerById;
const getCustomerByPhone = async (phone) => {
    return await CustomerModels_1.default.findOne({ phone });
};
exports.getCustomerByPhone = getCustomerByPhone;
const getCustomerByEmail = async (email) => {
    return await CustomerModels_1.default.findOne({ email });
};
exports.getCustomerByEmail = getCustomerByEmail;
const getAllCustomers = async (limit) => {
    let query = CustomerModels_1.default.find();
    if (limit)
        query = query.limit(limit);
    return await query.exec();
};
exports.getAllCustomers = getAllCustomers;
const updateCustomer = async (id, data) => {
    return await CustomerModels_1.default.findByIdAndUpdate(id, data, { new: true });
};
exports.updateCustomer = updateCustomer;
const deleteCustomer = async (id) => {
    return await CustomerModels_1.default.findByIdAndDelete(id);
};
exports.deleteCustomer = deleteCustomer;
//# sourceMappingURL=CustomerService.js.map