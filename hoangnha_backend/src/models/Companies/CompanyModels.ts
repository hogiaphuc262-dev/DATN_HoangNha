import mongoose, { Schema, Document } from 'mongoose';

export interface ICompany extends Document {
  parent_id?: mongoose.Types.ObjectId;
  name: string;
  code: string;
  type: 'parent' | 'branch';
  address?: string;
  phone?: string;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

const companySchema = new Schema<ICompany>(
  {
    parent_id: {
      type: Schema.Types.ObjectId,
      ref: 'Company',
      default: null
    },
    name: { type: String, required: true },
    code: { type: String, required: true, unique: true },
    type: { type: String, enum: ['parent', 'branch'], required: true },
    address: String,
    phone: String,
    is_active: { type: Boolean, default: true }
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

export default mongoose.model<ICompany>('Company', companySchema);
