import mongoose, { Schema, Document } from 'mongoose';

export interface ICart extends Document {
  user_id?: mongoose.Types.ObjectId;
  session_id?: string;
  branch_id: mongoose.Types.ObjectId;
  items: mongoose.Types.ObjectId[];
  total_items: number;
  total_price: number;
  expires_at: Date;
  created_at: Date;
  updated_at: Date;
}

const cartSchema = new Schema<ICart>(
  {
    user_id: { type: Schema.Types.ObjectId, ref: 'User' },
    session_id: String,
    branch_id: {
      type: Schema.Types.ObjectId,
      ref: 'Company',
      required: true
    },
    items: [{ type: Schema.Types.ObjectId, ref: 'CartItem' }],
    total_items: { type: Number, default: 0 },
    total_price: { type: Number, default: 0 },
    expires_at: { type: Date, default: () => new Date(+new Date() + 7*24*60*60*1000) }
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

cartSchema.index({ user_id: 1, branch_id: 1 });

export default mongoose.model<ICart>('Cart', cartSchema);
