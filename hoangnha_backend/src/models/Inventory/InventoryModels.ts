import mongoose, { Schema, Document } from 'mongoose';

export interface IInventory extends Document {
  product_variant_id: mongoose.Types.ObjectId;
  branch_id: mongoose.Types.ObjectId;
  on_hand: number;
  reserved: number;
  created_at: Date;
  updated_at: Date;
}

const inventorySchema = new Schema<IInventory>(
  {
    product_variant_id: {
      type: Schema.Types.ObjectId,
      ref: 'ProductVariant',
      required: true
    },
    branch_id: {
      type: Schema.Types.ObjectId,
      ref: 'Company',
      required: true
    },
    on_hand: { type: Number, default: 0, min: 0 },
    reserved: { type: Number, default: 0, min: 0 }
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

inventorySchema.index(
  { product_variant_id: 1, branch_id: 1 },
  { unique: true }
);

export default mongoose.model<IInventory>('Inventory', inventorySchema);
