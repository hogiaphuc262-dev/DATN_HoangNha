import mongoose, { Schema, Document } from 'mongoose';
import { USER_ROLES } from '../../config/constants';

export interface IUser extends Document {
  email: string;
  password_hash: string;
  full_name?: string;
  phone?: string;
  avatar_url?: string;
  roles: mongoose.Types.ObjectId[];
  branch_id?: mongoose.Types.ObjectId;
  is_active: boolean;
  last_login?: Date;
  created_at: Date;
  updated_at: Date;
}

const userSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    password_hash: { type: String, required: true },
    full_name: String,
    phone: String,
    avatar_url: String,
    roles: [{ type: Schema.Types.ObjectId, ref: 'Role' }],
    branch_id: { type: Schema.Types.ObjectId, ref: 'Company' },
    is_active: { type: Boolean, default: true },
    last_login: Date
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

export default mongoose.model<IUser>('User', userSchema);