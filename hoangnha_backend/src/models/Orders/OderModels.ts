import mongoose, { Schema, Document } from 'mongoose';

export interface IOrder extends Document {
  branch_id: mongoose.Types.ObjectId;
  code: string;
  customer_id?: mongoose.Types.ObjectId;
  user_id?: mongoose.Types.ObjectId;
  guest_email?: string;
  guest_phone?: string;
  shipping_address: {
    full_name: string;
    phone: string;
    address_line: string;
    city: string;
    district: string;
    ward: string;
  };
  items: mongoose.Types.ObjectId[];
  subtotal: number;
  shipping_fee: number;
  discount_amount: number;
  total_amount: number;
  status: 'pending' | 'confirmed' | 'shipping' | 'delivered' | 'cancelled' | 'returned';
  payment_status: 'unpaid' | 'paid' | 'partial' | 'refunded';
  payment_method: 'cod' | 'bank_transfer' | 'credit_card' | 'wallet';
  payment_date?: Date;
  notes?: string;
  created_at: Date;
  updated_at: Date;
}

const orderSchema = new Schema<IOrder>(
  {
    branch_id: {
      type: Schema.Types.ObjectId,
      ref: 'Company',
      required: true
    },
    code: { type: String, required: true, unique: true },
    customer_id: { type: Schema.Types.ObjectId, ref: 'Customer' },
    user_id: { type: Schema.Types.ObjectId, ref: 'User' },
    guest_email: String,
    guest_phone: String,
    shipping_address: {
      full_name: { type: String, required: true },
      phone: { type: String, required: true },
      address_line: { type: String, required: true },
      city: { type: String, required: true },
      district: { type: String, required: true },
      ward: { type: String, required: true }
    },
    items: [{ type: Schema.Types.ObjectId, ref: 'OrderItem' }],
    subtotal: { type: Number, required: true, min: 0 },
    shipping_fee: { type: Number, default: 0, min: 0 },
    discount_amount: { type: Number, default: 0, min: 0 },
    total_amount: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'shipping', 'delivered', 'cancelled', 'returned'],
      default: 'pending'
    },
    payment_status: {
      type: String,
      enum: ['unpaid', 'paid', 'partial', 'refunded'],
      default: 'unpaid'
    },
    payment_method: {
      type: String,
      enum: ['cod', 'bank_transfer', 'credit_card', 'wallet'],
      default: 'cod'
    },
    payment_date: Date,
    notes: String
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

orderSchema.index({ branch_id: 1, code: 1 }, { unique: true });

export default mongoose.model<IOrder>('Order', orderSchema);
