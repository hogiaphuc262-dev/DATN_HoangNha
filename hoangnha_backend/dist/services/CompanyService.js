"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCompany = exports.updateCompany = exports.getBranches = exports.getAllCompanies = exports.getCompanyById = exports.createCompany = void 0;
const CompanyModels_1 = __importDefault(require("../models/Companies/CompanyModels"));
const createCompany = async (companyData) => {
    return await CompanyModels_1.default.create(companyData);
};
exports.createCompany = createCompany;
const getCompanyById = async (id) => {
    return await CompanyModels_1.default.findById(id);
};
exports.getCompanyById = getCompanyById;
const getAllCompanies = async () => {
    return await CompanyModels_1.default.find().exec();
};
exports.getAllCompanies = getAllCompanies;
const getBranches = async (parentId) => {
    return await CompanyModels_1.default.find({ parent_id: parentId }).exec();
};
exports.getBranches = getBranches;
const updateCompany = async (id, data) => {
    return await CompanyModels_1.default.findByIdAndUpdate(id, data, { new: true });
};
exports.updateCompany = updateCompany;
const deleteCompany = async (id) => {
    return await CompanyModels_1.default.findByIdAndDelete(id);
};
exports.deleteCompany = deleteCompany;
//# sourceMappingURL=CompanyService.js.map