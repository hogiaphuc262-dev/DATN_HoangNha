import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../stores/store';
import { Trash2, Plus, Minus } from 'lucide-react';

export const Cart: React.FC = () => {
  const navigate = useNavigate();
  const cartItems = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateItem = useCartStore((state) => state.updateItem);
  const total = useCartStore((state) => state.getTotal());

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Giỏ hàng trống');
      return;
    }
    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div className="container py-12">
        <h1 className="text-3xl font-bold mb-8">Giỏ hàng</h1>
        <div className="text-center py-12">
          <p className="text-xl text-gray-600 mb-4">Giỏ hàng của bạn trống</p>
          <button
            onClick={() => navigate('/products')}
            className="btn-primary"
          >
            Tiếp tục mua sắm
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold mb-8">Giỏ hàng</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {cartItems.map((item: any) => (
              <div key={item.product_id} className="card flex gap-4">
                <div className="bg-light rounded w-24 h-24 flex-shrink-0"></div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-2">Sản phẩm {item.product_id.slice(0, 8)}</h3>
                  <p className="text-primary font-bold mb-4">
                    {item.price.toLocaleString('vi-VN')}₫
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateItem(item.product_id, item.quantity - 1)}
                      className="p-1 hover:bg-light rounded"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateItem(item.product_id, item.quantity + 1)}
                      className="p-1 hover:bg-light rounded"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold mb-4">
                    {(item.price * item.quantity).toLocaleString('vi-VN')}₫
                  </p>
                  <button
                    onClick={() => removeItem(item.product_id)}
                    className="text-red-600 hover:text-red-800 flex items-center gap-1"
                  >
                    <Trash2 size={16} />
                    Xóa
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="card h-fit">
          <h2 className="text-xl font-bold mb-6">Tóm tắt đơn hàng</h2>
          <div className="space-y-4 mb-6 border-b pb-6">
            <div className="flex justify-between">
              <span>Tạm tính:</span>
              <span className="font-bold">{total.toLocaleString('vi-VN')}₫</span>
            </div>
            <div className="flex justify-between">
              <span>Vận chuyển:</span>
              <span className="text-green-600 font-bold">Miễn phí</span>
            </div>
          </div>
          <div className="flex justify-between mb-6 text-lg">
            <span className="font-bold">Tổng cộng:</span>
            <span className="text-2xl font-bold text-primary">
              {total.toLocaleString('vi-VN')}₫
            </span>
          </div>
          <button
            onClick={handleCheckout}
            className="btn-primary w-full py-3 mb-2"
          >
            Thanh toán
          </button>
          <button
            onClick={() => navigate('/products')}
            className="btn-outline w-full py-3"
          >
            Tiếp tục mua sắm
          </button>
        </div>
      </div>
    </div>
  );
};
