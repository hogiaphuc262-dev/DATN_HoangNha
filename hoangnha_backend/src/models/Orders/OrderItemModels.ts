import mongoose, { Schema, Document } from 'mongoose';

export interface IOrderItem extends Document {
  order_id: mongoose.Types.ObjectId;
  product_variant_id: mongoose.Types.ObjectId;
  quantity: number;
  unit_price: number;
  total_price: number;
  created_at: Date;
}

const orderItemSchema = new Schema<IOrderItem>(
  {
    order_id: {
      type: Schema.Types.ObjectId,
      ref: 'Order',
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
  { timestamps: { createdAt: 'created_at' } }
);

export default mongoose.model<IOrderItem>('OrderItem', orderItemSchema);
