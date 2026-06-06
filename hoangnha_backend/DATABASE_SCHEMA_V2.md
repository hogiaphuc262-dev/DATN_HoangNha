# 📊 Database Schema - Hoàng Nhã Store (Updated - Multi-Branch ERD)

## 📌 Tổng Quan

Database sử dụng **MongoDB** với cấu trúc e-commerce **multi-branch**, **RBAC** (Role-Based Access Control), và quản lý inventory theo chi nhánh. Hỗ trợ cây danh mục, variants sản phẩm, và tracking lịch sử đơn hàng.

**19 Collections chính:**
1. Companies (Chi nhánh)
2. Users (Người dùng)
3. Roles (Vai trò)
4. Permissions (Quyền hạn)
5. Addresses (Địa chỉ)
6. Categories (Danh mục)
7. Products (Sản phẩm)
8. Attribute Types (Loại thuộc tính)
9. Attribute Values (Giá trị thuộc tính)
10. Product Variants (Biến thể sản phẩm)
11. Product Images (Hình ảnh)
12. Inventory (Tồn kho)
13. Carts (Giỏ hàng)
14. Cart Items (Chi tiết giỏ)
15. Customers (Khách hàng)
16. Orders (Đơn hàng)
17. Order Items (Chi tiết đơn)
18. Order Status Logs (Lịch sử trạng thái)
19. Reviews (Đánh giá)

---

## 📋 Chi Tiết Collections

### 1️⃣ **Companies Collection**

**Mô tả:** Quản lý công ty/chi nhánh (hỗ trợ multi-tenant)

```json
{
  "_id": ObjectId,
  "parent_id": "ObjectId | null (ref: Companies, null = công ty mẹ)",
  "name": "String (required)",
  "code": "String (unique, required)",
  "type": "String (enum: 'parent', 'branch')",
  "address": "String (optional)",
  "phone": "String (optional)",
  "is_active": "Boolean (default: true)",
  "created_at": "Date",
  "updated_at": "Date"
}
```

---

### 2️⃣ **Users Collection**

**Mô tả:** Người dùng hệ thống (staff, admin, customer)

```json
{
  "_id": ObjectId,
  "email": "String (unique, required)",
  "password_hash": "String (required, bcrypt)",
  "full_name": "String",
  "phone": "String",
  "avatar_url": "String (optional)",
  "roles": ["ObjectId (ref: Roles)"],
  "branch_id": "ObjectId (ref: Companies, optional)",
  "is_active": "Boolean (default: true)",
  "last_login": "Date (optional)",
  "created_at": "Date",
  "updated_at": "Date"
}
```

---

### 3️⃣ **Roles Collection**

**Mô tả:** Vai trò RBAC

```json
{
  "_id": ObjectId,
  "name": "String (enum: 'admin', 'manager', 'staff', 'customer')",
  "description": "String",
  "permissions": ["ObjectId (ref: Permissions)"],
  "created_at": "Date"
}
```

---

### 4️⃣ **Permissions Collection**

**Mô tả:** Quyền hệ thống

```json
{
  "_id": ObjectId,
  "action": "String (enum: 'create', 'read', 'update', 'delete')",
  "resource": "String (enum: 'products', 'orders', 'users', 'inventory', 'reports')",
  "description": "String"
}
```

---

### 5️⃣ **Addresses Collection**

**Mô tả:** Địa chỉ giao hàng

```json
{
  "_id": ObjectId,
  "user_id": "ObjectId | null (ref: Users)",
  "full_name": "String (required)",
  "phone": "String (required)",
  "address": "String (required)",
  "city": "String (required)",
  "district": "String (required)",
  "ward": "String (required)",
  "is_default": "Boolean (default: false)",
  "created_at": "Date"
}
```

---

### 6️⃣ **Categories Collection**

**Mô tả:** Danh mục (cây phân cấp)

```json
{
  "_id": ObjectId,
  "parent_id": "ObjectId | null (ref: Categories)",
  "name": "String (required)",
  "slug": "String (unique, lowercase)",
  "description": "String (optional)",
  "image_url": "String (optional)",
  "is_active": "Boolean (default: true)",
  "created_at": "Date"
}
```

---

### 7️⃣ **Products Collection**

**Mô tả:** Sản phẩm

```json
{
  "_id": ObjectId,
  "category_id": "ObjectId (ref: Categories, required)",
  "name": "String (required)",
  "slug": "String (unique)",
  "description": "Text",
  "brand": "String",
  "gender": "String (enum: 'male', 'female', 'unisex')",
  "base_price": "Number",
  "is_active": "Boolean (default: true)",
  "created_at": "Date",
  "updated_at": "Date"
}
```

---

### 8️⃣ **Attribute Types Collection**

**Mô tả:** Loại thuộc tính (size, color, material, etc)

```json
{
  "_id": ObjectId,
  "name": "String (enum: 'size', 'color', 'material', 'brand')",
  "display_name": "String (tiếng Việt)",
  "created_at": "Date"
}
```

---

### 9️⃣ **Attribute Values Collection**

**Mô tả:** Giá trị thuộc tính

```json
{
  "_id": ObjectId,
  "attribute_type_id": "ObjectId (ref: Attribute Types, required)",
  "value": "String (required)",
  "display_order": "Number (optional)"
}
```

---

### 🔟 **Product Variants Collection**

**Mô tả:** Biến thể sản phẩm (SKU, size, color)

```json
{
  "_id": ObjectId,
  "product_id": "ObjectId (ref: Products, required)",
  "sku": "String (unique, required)",
  "price": "Number (required)",
  "image_url": "String",
  "attributes": {
    "size": "String",
    "color": "String",
    "material": "String"
  },
  "is_active": "Boolean (default: true)",
  "created_at": "Date"
}
```

---

### 1️⃣1️⃣ **Product Images Collection**

**Mô tả:** Hình ảnh sản phẩm

```json
{
  "_id": ObjectId,
  "product_id": "ObjectId (ref: Products, required)",
  "url": "String (required)",
  "alt_text": "String",
  "is_primary": "Boolean (default: false)",
  "display_order": "Number",
  "created_at": "Date"
}
```

---

### 1️⃣2️⃣ **Inventory Collection**

**Mô tả:** Tồn kho theo variant + chi nhánh

```json
{
  "_id": ObjectId,
  "variant_id": "ObjectId (ref: Product Variants, required)",
  "branch_id": "ObjectId (ref: Companies, required)",
  "quantity_on_hand": "Number (tồn kho hiện tại)",
  "quantity_reserved": "Number (số lượng đã đặt)",
  "last_updated": "Date",
  "indexes": {
    "unique": "(variant_id, branch_id)"
  }
}
```

---

### 1️⃣3️⃣ **Carts Collection**

**Mô tả:** Giỏ hàng

```json
{
  "_id": ObjectId,
  "user_id": "ObjectId | null (ref: Users)",
  "session_id": "String (cho khách vãng lai)",
  "branch_id": "ObjectId (ref: Companies, required)",
  "items": ["ObjectId (ref: Cart Items)"],
  "created_at": "Date",
  "updated_at": "Date",
  "expires_at": "Date (tự động xóa sau 30 ngày)"
}
```

---

### 1️⃣4️⃣ **Cart Items Collection**

**Mô tả:** Chi tiết sản phẩm trong giỏ

```json
{
  "_id": ObjectId,
  "cart_id": "ObjectId (ref: Carts, required)",
  "variant_id": "ObjectId (ref: Product Variants, required)",
  "quantity": "Number (required, min: 1)",
  "added_at": "Date"
}
```

---

### 1️⃣5️⃣ **Customers Collection**

**Mô tả:** Khách hàng

```json
{
  "_id": ObjectId,
  "user_id": "ObjectId | null (ref: Users)",
  "full_name": "String (required)",
  "phone": "String (required)",
  "email": "String (optional)",
  "created_at": "Date"
}
```

---

### 1️⃣6️⃣ **Orders Collection**

**Mô tả:** Đơn hàng

```json
{
  "_id": ObjectId,
  "branch_id": "ObjectId (ref: Companies, required)",
  "customer_id": "ObjectId | null (ref: Customers)",
  "guest_name": "String (khách vãng lai)",
  "guest_phone": "String",
  "guest_address": "String",
  "address_id": "ObjectId | null (ref: Addresses)",
  "code": "String (unique, tự động: ORD-YYYYMMDD-XXXX)",
  "items": ["ObjectId (ref: Order Items)"],
  "status": "String (enum: 'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled')",
  "payment_status": "String (enum: 'unpaid', 'paid', 'refunded')",
  "payment_method": "String (enum: 'cod', 'bank_transfer', 'momo', 'credit_card')",
  "subtotal": "Number",
  "discount": "Number (default: 0)",
  "shipping_fee": "Number (default: 30000)",
  "total": "Number (required)",
  "notes": "String",
  "created_at": "Date",
  "updated_at": "Date"
}
```

---

### 1️⃣7️⃣ **Order Items Collection**

**Mô tả:** Chi tiết sản phẩm trong đơn

```json
{
  "_id": ObjectId,
  "order_id": "ObjectId (ref: Orders, required)",
  "variant_id": "ObjectId (ref: Product Variants, required)",
  "quantity": "Number (required)",
  "unit_price": "Number (giá tại lúc đặt)",
  "total": "Number (unit_price * quantity)"
}
```

---

### 1️⃣8️⃣ **Order Status Logs Collection**

**Mô tả:** Lịch sử thay đổi trạng thái

```json
{
  "_id": ObjectId,
  "order_id": "ObjectId (ref: Orders, required)",
  "from_status": "String",
  "to_status": "String",
  "changed_by": "ObjectId | null (ref: Users)",
  "notes": "String",
  "created_at": "Date"
}
```

---

### 1️⃣9️⃣ **Reviews Collection**

**Mô tả:** Đánh giá sản phẩm

```json
{
  "_id": ObjectId,
  "product_id": "ObjectId (ref: Products, required)",
  "variant_id": "ObjectId | null (ref: Product Variants)",
  "customer_id": "ObjectId (ref: Customers, required)",
  "order_id": "ObjectId | null (ref: Orders, xác thực)",
  "rating": "Number (1-5, required)",
  "title": "String (required)",
  "comment": "String (required)",
  "images": ["String (URLs)"],
  "is_verified": "Boolean (default: false)",
  "helpful_count": "Number (default: 0)",
  "unhelpful_count": "Number (default: 0)",
  "created_at": "Date",
  "updated_at": "Date"
}
```

---

## 🔗 Relationships Diagram

```
Companies
  ├── 1:N → Users (branch_id)
  ├── 1:N → Inventory (branch_id)
  ├── 1:N → Carts (branch_id)
  └── 1:N → Orders (branch_id)

Users ←→ Roles (N:N) ←→ Permissions

Categories (cây)
  ├── 1:N → Categories (parent_id)
  └── 1:N → Products (category_id)

Products
  ├── 1:N → Product Variants
  ├── 1:N → Product Images
  └── 1:N → Reviews

Product Variants
  ├── 1:N → Inventory
  ├── 1:N → Cart Items
  ├── 1:N → Order Items
  └── 1:N → Reviews

Customers
  ├── 1:1 → Users (optional)
  ├── 1:N → Orders
  └── 1:N → Reviews

Orders
  ├── 1:N → Order Items
  ├── 1:N → Order Status Logs
  └── 1:N → Reviews (optional)
```

---

**Tạo:** 15/04/2026 | **Version:** 2.0 | **Database:** MongoDB | **Architecture:** Multi-Branch RBAC
