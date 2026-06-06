"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const mongoose_1 = __importDefault(require("mongoose"));
const bcrypt_1 = __importDefault(require("bcrypt"));
dotenv_1.default.config();
// Models
const CompanyModels_1 = __importDefault(require("./models/Companies/CompanyModels"));
const UserModels_1 = __importDefault(require("./models/Users/UserModels"));
const RoleModels_1 = __importDefault(require("./models/Roles/RoleModels"));
const PermissionModels_1 = __importDefault(require("./models/Permissions/PermissionModels"));
const AddressModels_1 = __importDefault(require("./models/Addresses/AddressModels"));
const CategoryModels_1 = __importDefault(require("./models/Categories/CategoryModels"));
const ProductsModels_1 = __importDefault(require("./models/Products/ProductsModels"));
const AttributeTypeModels_1 = __importDefault(require("./models/AttributeTypes/AttributeTypeModels"));
const AttributeValueModels_1 = __importDefault(require("./models/AttributeValues/AttributeValueModels"));
const ProductVariantModels_1 = __importDefault(require("./models/ProductVariants/ProductVariantModels"));
const ProductImageModels_1 = __importDefault(require("./models/ProductImages/ProductImageModels"));
const InventoryModels_1 = __importDefault(require("./models/Inventory/InventoryModels"));
const ReviewModels_1 = __importDefault(require("./models/Reviews/ReviewModels"));
const MONGO_DB = process.env.MONGO_DB || 'mongodb://localhost:27017/hoangnha_backend';
async function seed() {
    try {
        console.log('📦 Connecting to MongoDB...');
        await mongoose_1.default.connect(MONGO_DB);
        console.log('✅ Connected to MongoDB');
        // Clear existing data
        console.log('🧹 Clearing existing data...');
        await Promise.all([
            CompanyModels_1.default.deleteMany({}),
            UserModels_1.default.deleteMany({}),
            RoleModels_1.default.deleteMany({}),
            PermissionModels_1.default.deleteMany({}),
            AddressModels_1.default.deleteMany({}),
            CategoryModels_1.default.deleteMany({}),
            ProductsModels_1.default.deleteMany({}),
            AttributeTypeModels_1.default.deleteMany({}),
            AttributeValueModels_1.default.deleteMany({}),
            ProductVariantModels_1.default.deleteMany({}),
            ProductImageModels_1.default.deleteMany({}),
            InventoryModels_1.default.deleteMany({}),
            ReviewModels_1.default.deleteMany({})
        ]);
        console.log('✅ Data cleared');
        // 1. Create Permissions
        console.log('📌 Creating permissions...');
        const perms = await PermissionModels_1.default.insertMany([
            { action: 'create', resource: 'products' },
            { action: 'read', resource: 'products' },
            { action: 'update', resource: 'products' },
            { action: 'delete', resource: 'products' },
            { action: 'create', resource: 'orders' },
            { action: 'read', resource: 'orders' },
            { action: 'update', resource: 'orders' },
            { action: 'read', resource: 'inventory' },
            { action: 'update', resource: 'inventory' }
        ]);
        console.log(`✅ Created ${perms.length} permissions`);
        // 2. Create Roles
        console.log('📌 Creating roles...');
        const roles = await RoleModels_1.default.insertMany([
            {
                name: 'admin',
                description: 'Administrator',
                permissions: perms.map(p => p._id)
            },
            {
                name: 'manager',
                description: 'Store Manager',
                permissions: perms.map(p => p._id)
            },
            {
                name: 'staff',
                description: 'Staff',
                permissions: perms.filter((p, i) => [1, 5, 8].includes(i)).map(p => p._id)
            },
            {
                name: 'customer',
                description: 'Customer',
                permissions: []
            }
        ]);
        console.log(`✅ Created ${roles.length} roles`);
        // 3. Create Companies
        console.log('📌 Creating companies...');
        const parentCompany = await CompanyModels_1.default.create({
            name: 'Hoàng Nhã Store',
            code: 'HN-HQ',
            type: 'parent',
            address: 'TP.HCM',
            phone: '0904123456'
        });
        const branches = await CompanyModels_1.default.insertMany([
            {
                parent_id: parentCompany._id,
                name: 'Hoàng Nhã - Chi nhánh 1',
                code: 'HN-B1',
                type: 'branch',
                address: 'Q1, TP.HCM',
                phone: '0901111111'
            },
            {
                parent_id: parentCompany._id,
                name: 'Hoàng Nhã - Chi nhánh 2',
                code: 'HN-B2',
                type: 'branch',
                address: 'Q7, TP.HCM',
                phone: '0902222222'
            }
        ]);
        console.log(`✅ Created ${branches.length} branches`);
        // 4. Create Users
        console.log('📌 Creating users...');
        const users = await UserModels_1.default.insertMany([
            {
                email: 'admin@hoangnha.com',
                password_hash: await bcrypt_1.default.hash('123456', 10),
                full_name: 'Admin User',
                phone: '0904123456',
                roles: [roles[0]._id],
                branch_id: parentCompany._id,
                is_active: true
            },
            {
                email: 'manager@hoangnha.com',
                password_hash: await bcrypt_1.default.hash('123456', 10),
                full_name: 'Manager User',
                phone: '0901234567',
                roles: [roles[1]._id],
                branch_id: branches[0]._id,
                is_active: true
            },
            {
                email: 'customer@example.com',
                password_hash: await bcrypt_1.default.hash('123456', 10),
                full_name: 'Customer User',
                phone: '0905555555',
                roles: [roles[3]._id],
                is_active: true
            }
        ]);
        console.log(`✅ Created ${users.length} users`);
        // 5. Create Addresses
        console.log('📌 Creating addresses...');
        const addresses = await AddressModels_1.default.insertMany([
            {
                user_id: users[2]._id,
                full_name: 'Customer User',
                phone: '0905555555',
                address_line: '123 Nguyễn Hữu Cảnh',
                city: 'TP.HCM',
                district: 'Bình Thạnh',
                ward: 'Ward 1',
                is_default: true,
                is_shipping: true,
                is_billing: true
            }
        ]);
        console.log(`✅ Created ${addresses.length} addresses`);
        // 6. Create Categories
        console.log('📌 Creating categories...');
        const categories = await CategoryModels_1.default.insertMany([
            { name: 'Áo sơ mi', slug: 'ao-so-mi', display_order: 1, is_active: true },
            { name: 'Quần tây', slug: 'quan-tay', display_order: 2, is_active: true },
            { name: 'T-shirt', slug: 't-shirt', display_order: 3, is_active: true },
            { name: 'Áo khoác', slug: 'ao-khoac', display_order: 4, is_active: true },
            { name: 'Váy nữ', slug: 'vay-nu', display_order: 5, is_active: true }
        ]);
        console.log(`✅ Created ${categories.length} categories`);
        // 7. Create Attribute Types
        console.log('📌 Creating attribute types...');
        const attrTypes = await AttributeTypeModels_1.default.insertMany([
            { name: 'Size', code: 'size', input_type: 'select', is_visible_on_product: true, is_filterable: true, display_order: 1 },
            { name: 'Color', code: 'color', input_type: 'select', is_visible_on_product: true, is_filterable: true, display_order: 2 },
            { name: 'Material', code: 'material', input_type: 'select', is_visible_on_product: true, is_filterable: false, display_order: 3 }
        ]);
        console.log(`✅ Created ${attrTypes.length} attribute types`);
        // 8. Create Attribute Values
        console.log('📌 Creating attribute values...');
        const attrValues = await AttributeValueModels_1.default.insertMany([
            { attribute_type_id: attrTypes[0]._id, value: 'S', display_order: 1 },
            { attribute_type_id: attrTypes[0]._id, value: 'M', display_order: 2 },
            { attribute_type_id: attrTypes[0]._id, value: 'L', display_order: 3 },
            { attribute_type_id: attrTypes[0]._id, value: 'XL', display_order: 4 },
            { attribute_type_id: attrTypes[1]._id, value: 'Red', color_code: '#FF0000', display_order: 1 },
            { attribute_type_id: attrTypes[1]._id, value: 'Blue', color_code: '#0000FF', display_order: 2 },
            { attribute_type_id: attrTypes[1]._id, value: 'Black', color_code: '#000000', display_order: 3 },
            { attribute_type_id: attrTypes[2]._id, value: 'Cotton', display_order: 1 },
            { attribute_type_id: attrTypes[2]._id, value: 'Polyester', display_order: 2 }
        ]);
        console.log(`✅ Created ${attrValues.length} attribute values`);
        // 9. Create Products
        console.log('📌 Creating products...');
        const products = await ProductsModels_1.default.insertMany([
            {
                name: 'Áo sơ mi trắng nam',
                slug: 'ao-so-mi-trang-nam',
                sku: 'ASM-001',
                description: 'Áo sơ mi chất lượng cao',
                category_id: categories[0]._id,
                brand: 'Hoàng Nhã',
                gender: 'nam',
                base_price: 350000,
                cost_price: 150000,
                is_active: true
            },
            {
                name: 'Quần tây đen nam',
                slug: 'quan-tay-den-nam',
                sku: 'QT-001',
                description: 'Quần tây lịch sự',
                category_id: categories[1]._id,
                brand: 'Hoàng Nhã',
                gender: 'nam',
                base_price: 500000,
                cost_price: 200000,
                is_active: true
            },
            {
                name: 'T-shirt nữ trắng',
                slug: 't-shirt-nu-trang',
                sku: 'TS-001',
                description: 'T-shirt thoải mái giá rẻ',
                category_id: categories[2]._id,
                brand: 'Hoàng Nhã',
                gender: 'nữ',
                base_price: 200000,
                cost_price: 70000,
                is_active: true
            }
        ]);
        console.log(`✅ Created ${products.length} products`);
        // 10. Create Product Variants
        console.log('📌 Creating product variants...');
        const variants = await ProductVariantModels_1.default.insertMany([
            {
                product_id: products[0]._id,
                sku: 'ASM-001-M-WH',
                attributes: { size: attrValues[1]._id, color: attrValues[2]._id },
                price: 350000,
                cost_price: 150000,
                is_active: true
            },
            {
                product_id: products[0]._id,
                sku: 'ASM-001-L-WH',
                attributes: { size: attrValues[2]._id, color: attrValues[2]._id },
                price: 350000,
                cost_price: 150000,
                is_active: true
            },
            {
                product_id: products[1]._id,
                sku: 'QT-001-M-BK',
                attributes: { size: attrValues[1]._id, color: attrValues[6]._id },
                price: 500000,
                cost_price: 200000,
                is_active: true
            },
            {
                product_id: products[2]._id,
                sku: 'TS-001-S-WH',
                attributes: { size: attrValues[0]._id, color: attrValues[2]._id },
                price: 200000,
                cost_price: 70000,
                is_active: true
            }
        ]);
        console.log(`✅ Created ${variants.length} variants`);
        // 11. Create Product Images
        console.log('📌 Creating product images...');
        const images = await ProductImageModels_1.default.insertMany([
            { product_id: products[0]._id, image_url: 'https://via.placeholder.com/300?text=Shirt+1', is_primary: true, display_order: 1 },
            { product_id: products[1]._id, image_url: 'https://via.placeholder.com/300?text=Pants+1', is_primary: true, display_order: 1 },
            { product_id: products[2]._id, image_url: 'https://via.placeholder.com/300?text=Tshirt+1', is_primary: true, display_order: 1 }
        ]);
        console.log(`✅ Created ${images.length} images`);
        // 12. Create Inventory
        console.log('📌 Creating inventory...');
        const inventory = await InventoryModels_1.default.insertMany([
            { product_variant_id: variants[0]._id, branch_id: branches[0]._id, on_hand: 50, reserved: 5 },
            { product_variant_id: variants[1]._id, branch_id: branches[0]._id, on_hand: 30, reserved: 2 },
            { product_variant_id: variants[2]._id, branch_id: branches[1]._id, on_hand: 100, reserved: 10 },
            { product_variant_id: variants[3]._id, branch_id: branches[0]._id, on_hand: 80, reserved: 8 }
        ]);
        console.log(`✅ Created ${inventory.length} inventory records`);
        // 13. Create Reviews
        console.log('📌 Creating reviews...');
        const reviews = await ReviewModels_1.default.insertMany([
            {
                product_id: products[0]._id,
                user_id: users[2]._id,
                rating: 5,
                title: 'Áo đẹp lắm!',
                comment: 'Chất liệu tốt, giao hàng nhanh',
                is_verified_purchase: true,
                is_approved: true,
                helpful_count: 10,
                unhelpful_count: 1
            },
            {
                product_id: products[1]._id,
                user_id: users[2]._id,
                rating: 4,
                title: 'Hài lòng',
                comment: 'Sản phẩm ổn, giá hợp lý',
                is_verified_purchase: true,
                is_approved: true,
                helpful_count: 5,
                unhelpful_count: 0
            }
        ]);
        console.log(`✅ Created ${reviews.length} reviews`);
        console.log('\n✅ ✅ ✅ SEED DATA COMPLETED ✅ ✅ ✅');
        console.log('📊 Summary:');
        console.log(`  - Companies: 1 parent + ${branches.length} branches`);
        console.log(`  - Users: ${users.length}`);
        console.log(`  - Roles: ${roles.length}`);
        console.log(`  - Categories: ${categories.length}`);
        console.log(`  - Products: ${products.length}`);
        console.log(`  - Variants: ${variants.length}`);
        console.log(`  - Inventory: ${inventory.length}`);
        console.log(`  - Reviews: ${reviews.length}`);
        await mongoose_1.default.disconnect();
        console.log('\n✅ Disconnected from MongoDB');
    }
    catch (error) {
        console.error('❌ Seed Error:', error);
        process.exit(1);
    }
}
seed();
//# sourceMappingURL=seed.js.map