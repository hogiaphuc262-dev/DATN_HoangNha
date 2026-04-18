import mongoose, { Schema, Document } from 'mongoose';

export interface ICartItem extends Document {
  cart_id: mongoose.Types.ObjectId;
  product_variant_id: mongoose.Types.ObjectId;
  quantity: number;
  unit_price: number;
  total_price: number;
  created_at: Date;
  updated_at: Date;
}

const cartItemSchema = new Schema<ICartItem>(
  {
    cart_id: {
      type: Schema.Types.ObjectId,
      ref: 'Cart',
      required: true
    },
    product_variant_id: {
      type: Schema.Types.ObjectId,
      ref: 'ProductVariant',
      required: true
    },
    quantity: { type: Number, required: true, min: 1 },
    unit_price: { type: Number, required: true, min: 0 },
    total_price: { type: Number, required: true, min: 0 }
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

cartItemSchema.index({ cart_id: 1, product_variant_id: 1 }, { unique: true });

export default mongoose.model<ICartItem>('CartItem', cartItemSchema);
