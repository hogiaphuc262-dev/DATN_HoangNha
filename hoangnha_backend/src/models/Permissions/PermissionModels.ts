import mongoose, { Schema, Document } from 'mongoose';

export interface IPermission extends Document {
  action: 'create' | 'read' | 'update' | 'delete';
  resource: 'products' | 'orders' | 'users' | 'inventory' | 'reports';
  description?: string;
}

const permissionSchema = new Schema<IPermission>({
  action: {
    type: String,
    enum: ['create', 'read', 'update', 'delete'],
    required: true
  },
  resource: {
    type: String,
    enum: ['products', 'orders', 'users', 'inventory', 'reports'],
    required: true
  },
  description: String
});

export default mongoose.model<IPermission>('Permission', permissionSchema);
