import mongoose, { Schema, Document } from 'mongoose';

export interface IReview extends Document {
  product_id: mongoose.Types.ObjectId;
  user_id: mongoose.Types.ObjectId;
  order_id?: mongoose.Types.ObjectId;
  rating: number;
  title: string;
  comment: string;
  is_verified_purchase: boolean;
  helpful_count: number;
  unhelpful_count: number;
  images?: string[];
  is_approved: boolean;
  created_at: Date;
  updated_at: Date;
}

const reviewSchema = new Schema<IReview>(
  {
    product_id: {
      type: Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    user_id: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    order_id: { type: Schema.Types.ObjectId, ref: 'Order' },
    rating: { type: Number, required: true, min: 1, max: 5 },
    title: { type: String, required: true },
    comment: { type: String, required: true },
    is_verified_purchase: { type: Boolean, default: false },
    helpful_count: { type: Number, default: 0 },
    unhelpful_count: { type: Number, default: 0 },
    images: [String],
    is_approved: { type: Boolean, default: true }
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

export default mongoose.model<IReview>('Review', reviewSchema);

