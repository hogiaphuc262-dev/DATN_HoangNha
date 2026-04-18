import mongoose, { Schema, Document } from 'mongoose';

export interface IAddress extends Document {
  user_id?: mongoose.Types.ObjectId;
  full_name: string;
  phone: string;
  address_line: string;
  city: string;
  district: string;
  ward: string;
  postal_code?: string;
  is_default: boolean;
  is_shipping: boolean;
  is_billing: boolean;
  created_at: Date;
  updated_at: Date;
}

const addressSchema = new Schema<IAddress>(
  {
    user_id: { type: Schema.Types.ObjectId, ref: 'User' },
    full_name: { type: String, required: true },
    phone: { type: String, required: true },
    address_line: { type: String, required: true },
    city: { type: String, required: true },
    district: { type: String, required: true },
    ward: { type: String, required: true },
    postal_code: String,
    is_default: { type: Boolean, default: false },
    is_shipping: { type: Boolean, default: true },
    is_billing: { type: Boolean, default: false }
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

export default mongoose.model<IAddress>('Address', addressSchema);
