import mongoose, { Schema, Document } from 'mongoose';

export interface ICustomer extends Document {
  user_id?: mongoose.Types.ObjectId;
  full_name: string;
  email?: string;
  phone: string;
  company_name?: string;
  tax_code?: string;
  is_imported: boolean;
  created_at: Date;
  updated_at: Date;
}

const customerSchema = new Schema<ICustomer>(
  {
    user_id: { type: Schema.Types.ObjectId, ref: 'User' },
    full_name: { type: String, required: true },
    email: String,
    phone: { type: String, required: true },
    company_name: String,
    tax_code: String,
    is_imported: { type: Boolean, default: false }
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

export default mongoose.model<ICustomer>('Customer', customerSchema);
