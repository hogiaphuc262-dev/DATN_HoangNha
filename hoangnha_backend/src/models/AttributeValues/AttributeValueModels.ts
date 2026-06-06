import mongoose, { Schema, Document } from 'mongoose';

export interface IAttributeValue extends Document {
  attribute_type_id: mongoose.Types.ObjectId;
  value: string;
  color_code?: string;
  display_order: number;
  created_at: Date;
}

const attributeValueSchema = new Schema<IAttributeValue>(
  {
    attribute_type_id: {
      type: Schema.Types.ObjectId,
      ref: 'AttributeType',
      required: true
    },
    value: { type: String, required: true },
    color_code: String,
    display_order: { type: Number, default: 0 }
  },
  { timestamps: { createdAt: 'created_at' } }
);

export default mongoose.model<IAttributeValue>('AttributeValue', attributeValueSchema);
