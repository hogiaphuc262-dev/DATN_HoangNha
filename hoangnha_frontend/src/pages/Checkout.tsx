import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { orderService, cartService } from '../services/api';
import { useCartStore } from '../stores/store';
import { useAuth } from '../contexts/AuthContext';
import { LoadingSpinner } from '../components/Loading';

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const cartItems = useCartStore((state) => state.items);
  const total = useCartStore((state) => state.getTotal());
  const clearCart = useCartStore((state) => state.clearCart);
  
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    notes: '',
  });

  if (!isAuthenticated) {
    return (
      <div className="container py-12 text-center">
        <p className="text-xl text-gray-600 mb-4">Vui lòng đăng nhập để tiếp tục</p>
        <button
          onClick={() => navigate('/login')}
          className="btn-primary"
        >
          Đăng nhập
        </button>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="container py-12 text-center">
        <p className="text-xl text-gray-600 mb-4">Giỏ hàng trống</p>
        <button
          onClick={() => navigate('/products')}
          className="btn-primary"
        >
          Quay lại mua sắm
        </button>
      </div>
    );
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Create order with items
      const orderData = {
        customer_name: formData.name,
        customer_email: formData.email,
        customer_phone: formData.phone,
        shipping_address: `${formData.address}, ${formData.city}, ${formData.postalCode}`,
        items: cartItems,
        total_amount: total,
        notes: formData.notes,
      };

      await orderService.create(orderData);
      
      // Clear cart
      clearCart();
      await cartService.clearCart();

      // Redirect to success page
      navigate('/order-success');
    } catch (error) {
      console.error('Error creating order:', error);
      alert('Lỗi tạo đơn hàng. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold mb-8">Thanh toán</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Order Summary */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="card space-y-6">
            <h2 className="text-xl font-bold">Thông tin giao hàng</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Họ tên</label>
                <input
                  type="text"
                  name="name"
                  className="input"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  className="input"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Số điện thoại</label>
                <input
                  type="tel"
                  name="phone"
                  className="input"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Địa chỉ</label>
                <input
                  type="text"
                  name="address"
                  className="input"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Thành phố</label>
                <input
                  type="text"
                  name="city"
                  className="input"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Mã bưu điện</label>
                <input
                  type="text"
                  name="postalCode"
                  className="input"
                  value={formData.postalCode}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Ghi chú (tùy chọn)</label>
              <textarea
                name="notes"
                className="input h-32"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Ghi chú thêm về đơn hàng..."
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 flex items-center justify-center gap-2"
            >
              {loading && <LoadingSpinner />}
              {loading ? 'Đang xử lý...' : 'Xác nhận đơn hàng'}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="card h-fit">
          <h2 className="text-xl font-bold mb-6">Tóm tắt đơn hàng</h2>
          <div className="space-y-4 mb-6 border-b pb-6 max-h-96 overflow-y-auto">
            {cartItems.map((item: any) => (
              <div key={item.product_id} className="flex justify-between text-sm">
                <span>
                  Sản phẩm {item.product_id.slice(0, 8)} x {item.quantity}
                </span>
                <span className="font-bold">
                  {(item.price * item.quantity).toLocaleString('vi-VN')}₫
                </span>
              </div>
            ))}
          </div>
          <div className="space-y-4 border-b pb-6 mb-6">
            <div className="flex justify-between">
              <span>Tạm tính:</span>
              <span className="font-bold">{total.toLocaleString('vi-VN')}₫</span>
            </div>
            <div className="flex justify-between">
              <span>Vận chuyển:</span>
              <span className="text-green-600 font-bold">Miễn phí</span>
            </div>
          </div>
          <div className="flex justify-between text-lg">
            <span className="font-bold">Tổng cộng:</span>
            <span className="text-2xl font-bold text-primary">
              {total.toLocaleString('vi-VN')}₫
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
