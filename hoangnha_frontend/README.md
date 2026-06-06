# Hoàng Nhã Fashion Store - Frontend

Ứng dụng web thương mại điện tử xây dựng với React, TypeScript, và Tailwind CSS.

## Tính năng

- 🛒 Mua sắm sản phẩm với giao diện thân thiện
- 👤 Đăng nhập / Đăng ký tài khoản
- 🛍️ Quản lý giỏ hàng
- 💳 Thanh toán trực tuyến
- ⭐ Đánh giá và bình luận sản phẩm
- 👁️ Xem lịch sử đơn hàng
- 📱 Thiết kế responsive

## Công nghệ

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router** - Navigation
- **Zustand** - State management
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## Cài đặt

### Yêu cầu
- Node.js 16+
- npm hoặc yarn

### Bước 1: Cài đặt dependencies
```bash
npm install
```

### Bước 2: Thiết lập biến môi trường
Tạo file `.env.local` (nếu cần):
```
VITE_API_URL=http://localhost:3001/api
```

### Bước 3: Chạy ứng dụng
```bash
npm run dev
```

Ứng dụng sẽ chạy tại `http://localhost:5173`

## Build

```bash
npm run build
```

## Cấu trúc thư mục

```
src/
├── components/       # Reusable components
├── contexts/        # React contexts
├── lib/             # Utilities
├── pages/           # Page components
├── services/        # API services
├── stores/          # Zustand stores
├── App.tsx          # Main app component
├── index.css        # Global styles
└── main.tsx         # Entry point
```

## API Endpoints

Backend chạy tại `http://localhost:3001`

### Authentication
- `POST /api/user/register` - Đăng ký
- `POST /api/user/login` - Đăng nhập
- `GET /api/user/profile` - Lấy hồ sơ
- `PUT /api/user/profile` - Cập nhật hồ sơ

### Products
- `GET /api/product` - Lấy danh sách sản phẩm
- `GET /api/product/:id` - Lấy chi tiết sản phẩm
- `GET /api/product/search?q=query` - Tìm kiếm sản phẩm

### Cart
- `GET /api/cart` - Lấy giỏ hàng
- `POST /api/cart/add` - Thêm vào giỏ
- `PUT /api/cart/update` - Cập nhật sản phẩm
- `DELETE /api/cart/remove` - Xóa sản phẩm
- `DELETE /api/cart/clear` - Xóa tất cả

### Orders
- `GET /api/order` - Lấy danh sách đơn hàng
- `GET /api/order/:id` - Lấy chi tiết đơn hàng
- `POST /api/order` - Tạo đơn hàng

### Reviews
- `GET /api/review/product/:id` - Lấy đánh giá sản phẩm
- `POST /api/review` - Tạo đánh giá

## Hướng dẫn sử dụng

### 1. Đăng ký / Đăng nhập
Nhấp vào "Đăng ký" hoặc "Đăng nhập" ở góc trên cùng bên phải

### 2. Duyệt sản phẩm
- Xem toàn bộ sản phẩm tại trang "Sản phẩm"
- Tìm kiếm bằng từ khóa
- Click vào sản phẩm để xem chi tiết

### 3. Mua sắm
- Chọn số lượng và nhấp "Thêm vào giỏ hàng"
- Xem giỏ hàng và chỉnh sửa nếu cần
- Nhấp "Thanh toán" để hoàn thành đơn hàng

### 4. Quản lý tài khoản
- Xem hồ sơ tại "Hồ sơ cá nhân"
- Xem lịch sử đơn hàng

## Liên hệ

Email: contact@hoangnh.com
Website: https://hoangnh.com

## License

MIT License
