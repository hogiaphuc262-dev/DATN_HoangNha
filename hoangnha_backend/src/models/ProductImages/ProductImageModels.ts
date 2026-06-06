import mongoose, { Schema, Document } from 'mongoose';

export interface IProductImage extends Document {
  product_id: mongoose.Types.ObjectId;
  image_url: string;
  alt_text?: string;
  is_primary: boolean;
  display_order: number;
  created_at: Date;
}

const productImageSchema = new Schema<IProductImage>(
  {
    product_id: {
      type: Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    image_url: { type: String, required: true },
    alt_text: String,
    is_primary: { type: Boolean, default: false },
    display_order: { type: Number, default: 0 }
  },
  { timestamps: { createdAt: 'created_at' } }
);

export default mongoose.model<IProductImage>('ProductImage', productImageSchema);
