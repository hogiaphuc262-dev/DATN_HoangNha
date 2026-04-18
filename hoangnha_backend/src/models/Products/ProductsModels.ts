import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  slug: string;
  sku: string;
  description?: string;
  category_id: mongoose.Types.ObjectId;
  brand?: string;
  gender: 'nam' | 'nữ' | 'unisex';
  base_price: number;
  cost_price?: number;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

const productSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    sku: { type: String, required: true, unique: true },
    description: String,
    category_id: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: true
    },
    brand: String,
    gender: {
      type: String,
      enum: ['nam', 'nữ', 'unisex'],
      required: true
    },
    base_price: { type: Number, required: true, min: 0 },
    cost_price: { type: Number, min: 0 },
    is_active: { type: Boolean, default: true }
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

export default mongoose.model<IProduct>('Product', productSchema);