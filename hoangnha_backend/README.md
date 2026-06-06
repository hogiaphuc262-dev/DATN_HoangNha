# Hoangnha Backend TypeScript

## Cấu trúc Dự án

```
src/
├── index.ts              # Entry point
├── controllers/          # Controllers (logic xử lý request)
│   └── Usercontroller.ts
├── services/            # Services (logic kinh doanh)
│   └── UserService.ts
├── models/              # Models (schema database)
│   ├── Users/
│   │   └── UserModels.ts
│   ├── Products/
│   │   └── ProductsModels.ts
│   ├── Cart/
│   │   └── CartModels.ts
│   └── Oders/
│       └── OderModels.ts
├── router/              # Router (API routes)
│   ├── index.ts
│   └── UserRouter.ts
├── middlewares/         # Middlewares
└── utils/              # Utilities
```

## Cài Đặt

1. **Cài Đặt Dependencies:**
   ```bash
   npm install
   ```

2. **Cấu Hình Environment:**
   - Sao chép file `.env.example` thành `.env`
   - Cập nhật giá trị trong `.env`:
   ```
   PORT=3001
   MONGO_DB=mongodb://localhost:27017/hoangnha_backend
   ```

## Chạy Dự án

### Development Mode (với hot reload):
```bash
npm run dev
```

### Production Build:
```bash
npm run build
npm start
```

## Công Nghệ

- **Runtime:** Node.js
- **Language:** TypeScript
- **Framework:** Express.js
- **Database:** MongoDB + Mongoose
- **Dev Tools:** 
  - ts-node (chạy TypeScript trực tiếp)
  - nodemon (auto-reload)
  - TypeScript Compiler

## API Endpoints

### User Routes (`/api/user`)
- `POST /api/user` - Tạo user mới
  ```json
  {
    "name": "Người dùng",
    "email": "user@example.com",
    "password": "password123",
    "confirmPassword": "password123",
    "phone": "0123456789"
  }
  ```

## Type Safety

Toàn bộ code đã được viết với **strict TypeScript**:
- Tất cả functions có type annotations
- Tất cả interfaces được định nghĩa
- Request/Response types được xác định rõ

Lợi ích:
- Phát hiện lỗi tại compile-time
- Better IDE autocomplete
- Code documentation tuyệt vời
- Dễ bảo trì và refactor
