import mongoose, { Document } from 'mongoose';
interface ICart extends Document {
    userId: mongoose.Types.ObjectId;
    items: Array<{
        productId: mongoose.Types.ObjectId;
        quantity: number;
        price: number;
    }>;
    totalPrice: number;
    createdAt?: Date;
    updatedAt?: Date;
}
declare const CartModels: mongoose.Model<ICart, {}, {}, {}, mongoose.Document<unknown, {}, ICart, {}, mongoose.DefaultSchemaOptions> & ICart & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, ICart>;
export default CartModels;
//# sourceMappingURL=CartModels.d.ts.map