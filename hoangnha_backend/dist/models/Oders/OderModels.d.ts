import mongoose, { Document } from 'mongoose';
interface IOrder extends Document {
    branch_id: mongoose.Types.ObjectId;
    customer_id?: mongoose.Types.ObjectId;
    guest_name?: string;
    guest_phone?: string;
    guest_address?: string;
    address_id?: mongoose.Types.ObjectId;
    code?: string;
    status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
    payment_status: 'unpaid' | 'paid' | 'refunded';
    payment_method?: 'cod' | 'bank_transfer' | 'momo';
    subtotal?: number;
    discount?: number;
    shipping_fee?: number;
    total?: number;
    note?: string;
    assigned_to?: mongoose.Types.ObjectId;
    created_by?: mongoose.Types.ObjectId;
    createdAt?: Date;
    updatedAt?: Date;
}
declare const OrderModels: mongoose.Model<IOrder, {}, {}, {}, mongoose.Document<unknown, {}, IOrder, {}, mongoose.DefaultSchemaOptions> & IOrder & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IOrder>;
export default OrderModels;
//# sourceMappingURL=OderModels.d.ts.map