import mongoose from 'mongoose';

const MONGO_DB = process.env.MONGO_DB || 'mongodb://localhost:27017/hoangnha_backend';

export const connectDB = async (): Promise<void> => {
  try {
    await mongoose.connect(MONGO_DB);
    console.log('✅ Kết nối MongoDB thành công');
  } catch (error) {
    console.error('❌ Lỗi kết nối MongoDB:', error);
    process.exit(1);
  }
};

export const disconnectDB = async (): Promise<void> => {
  try {
    await mongoose.disconnect();
    console.log('✅ Ngắt kết nối MongoDB thành công');
  } catch (error) {
    console.error('❌ Lỗi ngắt kết nối MongoDB:', error);
  }
};
