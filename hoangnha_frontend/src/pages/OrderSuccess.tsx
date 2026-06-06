import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

export const OrderSuccess: React.FC = () => {
  return (
    <div className="container py-24">
      <div className="card max-w-md mx-auto text-center">
        <CheckCircle size={64} className="mx-auto text-green-600 mb-6" />
        <h1 className="text-3xl font-bold mb-4">Đặt hàng thành công!</h1>
        <p className="text-gray-600 mb-8">
          Đơn hàng của bạn đã được ghi nhận. Bạn sẽ nhận được email xác nhận trong vài phút.
        </p>
        <div className="space-y-2 mb-8">
          <p className="text-sm text-gray-600">
            Kiểm tra email của bạn để theo dõi đơn hàng.
          </p>
        </div>
        <Link to="/" className="btn-primary w-full mb-2">
          Quay về trang chủ
        </Link>
        <Link to="/products" className="btn-outline w-full">
          Tiếp tục mua sắm
        </Link>
      </div>
    </div>
  );
};
