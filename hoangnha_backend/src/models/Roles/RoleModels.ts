import mongoose, { Schema, Document } from 'mongoose';

export interface IRole extends Document {
  name: 'admin' | 'manager' | 'staff' | 'customer';
  description?: string;
  permissions: mongoose.Types.ObjectId[];
  created_at: Date;
}

const roleSchema = new Schema<IRole>(
  {
    name: {
      type: String,
      enum: ['admin', 'manager', 'staff', 'customer'],
      required: true,
      unique: true
    },
    description: String,
    permissions: [{ type: Schema.Types.ObjectId, ref: 'Permission' }]
  },
  { timestamps: { createdAt: 'created_at' } }
);

export default mongoose.model<IRole>('Role', roleSchema);
