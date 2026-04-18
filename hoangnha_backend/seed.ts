import mongoose from 'mongoose';
import dotenv from 'dotenv';
import CategoryModels from './src/models/Categories/CategoryModels';
import ProductModels from './src/models/Products/ProductsModels';
import UserModels from './src/models/Users/UserModels';
import bcrypt from 'bcrypt';

dotenv.config();

const MONGO_DB = process.env.MONGO_DB || 'mongodb://localhost:27017/hoangnha_backend';

const seedData = async () => {
  try {
    await mongoose.connect(MONGO_DB);
    console.log('✅ Kết nối MongoDB thành công');

    // Clear old data
    await CategoryModels.deleteMany({});
    await ProductModels.deleteMany({});
    await UserModels.deleteMany({});
    console.log('🗑️  Xóa dữ liệu cũ');

    // Seed Categories
    const categories = await CategoryModels.insertMany([
      { name: 'Áo sơ mi', slug: 'ao-so-mi', description: 'Áo sơ mi nam cao cấp' },
      { name: 'Quần tây', slug: 'quan-tay', description: 'Quần tây lịch sự' },
      { name: 'T-shirt', slug: 't-shirt', description: 'T-shirt thời trang' },
      { name: 'Áo khoác', slug: 'ao-khoac', description: 'Áo khoác nam nữ' },
      { name: 'Váy nữ', slug: 'vay-nu', description: 'Váy nữ xinh xắn' }
    ]);
    console.log(`✅ Tạo ${categories.length} danh mục`);

    // Seed Products
    const products = await ProductModels.insertMany([
      {
        name: 'Áo sơ mi trắng premium',
        description: 'Áo sơ mi trắng 100% cotton, thoáng mát',
        price: 299000,
        salePrice: 199000,
        quantity: 50,
        category: categories[0]._id,
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Trắng', 'Xanh', 'Đen'],
        rating: 4.5,
        reviews: 12
      },
      {
        name: 'Quần tây đen',
        description: 'Quần tây đen lịch sự, phù hợp công sở',
        price: 399000,
        salePrice: 299000,
        quantity: 30,
        category: categories[1]._id,
        sizes: ['28', '30', '32', '34'],
        colors: ['Đen', 'Xám', 'Nâu'],
        rating: 4.8,
        reviews: 25
      },
      {
        name: 'T-shirt Cotton Basic',
        description: 'T-shirt cotton basic nhiều màu sắc',
        price: 129000,
        salePrice: 89000,
        quantity: 100,
        category: categories[2]._id,
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Đen', 'Trắng', 'Xám', 'Xanh dương'],
        rating: 4.3,
        reviews: 45
      },
      {
        name: 'Áo khoác denim',
        description: 'Áo khoác denim vintage, phong cách retro',
        price: 549000,
        salePrice: 399000,
        quantity: 25,
        category: categories[3]._id,
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Xanh denim', 'Xanh nhạt'],
        rating: 4.7,
        reviews: 18
      },
      {
        name: 'Váy dài hoa',
        description: 'Váy dài hoa họa tiết xinh xắn, thoáng mát',
        price: 349000,
        salePrice: 249000,
        quantity: 40,
        category: categories[4]._id,
        sizes: ['S', 'M', 'L'],
        colors: ['Hoa xanh', 'Hoa hồng', 'Hoa vàng'],
        rating: 4.6,
        reviews: 20
      }
    ]);
    console.log(`✅ Tạo ${products.length} sản phẩm`);

    // Seed Users
    const hashPassword = await bcrypt.hash('123456', 10);
    const users = await UserModels.insertMany([
      {
        name: 'Admin Hoàng Nhã',
        email: 'admin@hoangnha.com',
        password: hashPassword,
        phone: '0901234567',
        address: '123 Đường Nguyễn Huệ, Quận 1, TP.HCM',
        role: 'admin',
        isActive: true
      },
      {
        name: 'Khách hàng Demo',
        email: 'customer@example.com',
        password: hashPassword,
        phone: '0909876543',
        address: '456 Đường Trần Hưng Đạo, Quận 5, TP.HCM',
        role: 'customer',
        isActive: true
      }
    ]);
    console.log(`✅ Tạo ${users.length} người dùng`);

    console.log('\n✅ Seed dữ liệu thành công!');
    console.log('\n📝 Tài khoản demo:');
    console.log('   Admin: admin@hoangnha.com / 123456');
    console.log('   Customer: customer@example.com / 123456');

    await mongoose.disconnect();
  } catch (error) {
    console.error('❌ Lỗi seed dữ liệu:', error);
    process.exit(1);
  }
};

seedData();
