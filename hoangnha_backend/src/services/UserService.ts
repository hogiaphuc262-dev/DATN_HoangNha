import UserModels, { IUser } from '../models/Users/UserModels';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const createUser = async (userData: {
  full_name: string;
  email: string;
  password: string;
  phone: string;
}): Promise<any> => {
  const existUser = await UserModels.findOne({ email: userData.email });
  if (existUser) {
    throw new Error('Email đã được đăng ký');
  }

  const passHash = await bcrypt.hash(userData.password, 10);
  const user = await UserModels.create({
    email: userData.email,
    password_hash: passHash,
    full_name: userData.full_name,
    phone: userData.phone
  });

  return user;
};

export const loginUser = async (email: string, password: string): Promise<any> => {
  const user = await UserModels.findOne({ email });
  if (!user) {
    throw new Error('Email hoặc mật khẩu không chính xác');
  }

  const isPassword = await bcrypt.compare(password, user.password_hash);
  if (!isPassword) {
    throw new Error('Email hoặc mật khẩu không chính xác');
  }

  const token = jwt.sign(
    { id: user._id, email: user.email, roles: user.roles },
    process.env.JWT_SECRET || 'your-secret-key',
    { expiresIn: '7d' }
  );

  return { token, user };
};

export const getUserById = async (id: string): Promise<IUser | null> => {
  return await UserModels.findById(id).select('-password_hash');
};

export const updateUser = async (id: string, userData: Partial<IUser>): Promise<IUser | null> => {
  return await UserModels.findByIdAndUpdate(id, userData, { new: true }).select('-password');
};
