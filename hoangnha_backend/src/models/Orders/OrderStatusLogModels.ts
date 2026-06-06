import mongoose, { Schema, Document } from 'mongoose';

export interface IOrderStatusLog extends Document {
  order_id: mongoose.Types.ObjectId;
  status: string;
  changed_by: mongoose.Types.ObjectId;
  notes?: string;
  created_at: Date;
}

const orderStatusLogSchema = new Schema<IOrderStatusLog>(
  {
    order_id: {
      type: Schema.Types.ObjectId,
      ref: 'Order',
      required: true
    },
    status: { type: String, required: true },
    changed_by: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    notes: String
  },
  { timestamps: { createdAt: 'created_at' } }
);

export default mongoose.model<IOrderStatusLog>('OrderStatusLog', orderStatusLogSchema);
