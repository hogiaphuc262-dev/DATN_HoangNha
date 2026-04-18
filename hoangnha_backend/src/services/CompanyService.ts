import CompanyModels, { ICompany } from '../models/Companies/CompanyModels';

export const createCompany = async (companyData: Partial<ICompany>): Promise<ICompany> => {
  return await CompanyModels.create(companyData);
};

export const getCompanyById = async (id: string): Promise<ICompany | null> => {
  return await CompanyModels.findById(id);
};

export const getAllCompanies = async (): Promise<ICompany[]> => {
  return await CompanyModels.find().exec();
};

export const getBranches = async (parentId: string): Promise<ICompany[]> => {
  return await CompanyModels.find({ parent_id: parentId }).exec();
};

export const updateCompany = async (id: string, data: Partial<ICompany>): Promise<ICompany | null> => {
  return await CompanyModels.findByIdAndUpdate(id, data, { new: true });
};

export const deleteCompany = async (id: string): Promise<ICompany | null> => {
  return await CompanyModels.findByIdAndDelete(id);
};
