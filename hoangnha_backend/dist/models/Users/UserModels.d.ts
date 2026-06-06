import mongoose, { Document } from 'mongoose';
interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    phone: string;
    createdAt?: Date;
    updatedAt?: Date;
}
declare const UserModels: mongoose.Model<IUser, {}, {}, {}, mongoose.Document<unknown, {}, IUser, {}, mongoose.DefaultSchemaOptions> & IUser & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IUser>;
export default UserModels;
//# sourceMappingURL=UserModels.d.ts.map