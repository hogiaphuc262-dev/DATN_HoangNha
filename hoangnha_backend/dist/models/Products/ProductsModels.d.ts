import mongoose, { Document } from 'mongoose';
interface IProduct extends Document {
    name: string;
    description?: string;
    price: number;
    quantity: number;
    category?: string;
    createdAt?: Date;
    updatedAt?: Date;
}
declare const ProductModels: mongoose.Model<IProduct, {}, {}, {}, mongoose.Document<unknown, {}, IProduct, {}, mongoose.DefaultSchemaOptions> & IProduct & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IProduct>;
export default ProductModels;
//# sourceMappingURL=ProductsModels.d.ts.map