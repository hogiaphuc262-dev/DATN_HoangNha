import mongoose, { Schema, Document } from 'mongoose';

export interface IProductVariant extends Document {
  product_id: mongoose.Types.ObjectId;
  sku: string;
  attributes: Record<string, mongoose.Types.ObjectId>;
  price: number;
  cost_price?: number;
  weight?: number;
  dimensions?: string;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

const productVariantSchema = new Schema<IProductVariant>(
  {
    product_id: {
      type: Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    sku: { type: String, required: true, unique: true },
    attributes: { type: Map, of: Schema.Types.ObjectId, default: {} },
    price: { type: Number, required: true, min: 0 },
    cost_price: { type: Number, min: 0 },
    weight: Number,
    dimensions: String,
    is_active: { type: Boolean, default: true }
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

productVariantSchema.index({ product_id: 1, sku: 1 }, { unique: true });

export default mongoose.model<IProductVariant>('ProductVariant', productVariantSchema);
