import mongoose, { Schema, Document } from 'mongoose';

export interface IAttributeType extends Document {
  name: string;
  code: string;
  input_type: 'select' | 'checkbox' | 'text';
  is_visible_on_product: boolean;
  is_filterable: boolean;
  display_order: number;
  created_at: Date;
}

const attributeTypeSchema = new Schema<IAttributeType>(
  {
    name: { type: String, required: true },
    code: { type: String, required: true, unique: true },
    input_type: {
      type: String,
      enum: ['select', 'checkbox', 'text'],
      default: 'select'
    },
    is_visible_on_product: { type: Boolean, default: true },
    is_filterable: { type: Boolean, default: true },
    display_order: { type: Number, default: 0 }
  },
  { timestamps: { createdAt: 'created_at' } }
);

export default mongoose.model<IAttributeType>('AttributeType', attributeTypeSchema);
