import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { LoadingSpinner } from '../components/Loading';

export const Register: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    address: '',
    rank: '',
    agreeTerms: false,
    newsletter: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({
        ...prev,
        [name]: checked,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authService.register(
        formData.name,
        formData.email,
        formData.password,
        formData.confirmPassword,
        formData.phone
      );
      login(response.data.user, response.data.token);
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Đăng ký thất bại');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-register-pink">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container py-6">
          <h1 className="text-2xl font-bold text-slate-900">THÔNG TIN CÁ NHÂN</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {error && (
            <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* 2-Column Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Left Column */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">Email*</label>
                  <input
                    type="email"
                    name="email"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="hoangnha@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">SỐ ĐT*</label>
                  <input
                    type="tel"
                    name="phone"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="0123456789"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">Giá Phác</label>
                  <select
                    name="rank"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
                    value={formData.rank}
                    onChange={handleChange}
                  >
                    <option value="">Chọn loại hạng thương phủ của bạn</option>
                    <option value="standard">Tiêu chuẩn</option>
                    <option value="premium">Premium</option>
                    <option value="vip">VIP</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">Địa chỉ</label>
                  <input
                    type="text"
                    name="address"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Nhập địa chỉ"
                  />
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">Họ tên*</label>
                  <input
                    type="text"
                    name="name"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Nhập họ tên"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">Mật khẩu*</label>
                  <input
                    type="password"
                    name="password"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    placeholder="Nhập mật khẩu"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">Xác nhận mật khẩu*</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    placeholder="Nhập lại mật khẩu"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">QH (tỷ lệ hoa hồng)</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
                    placeholder="VD: 8% với tối thiểu"
                  />
                </div>
              </div>
            </div>

            {/* Checkboxes */}
            <div className="space-y-3 mb-6 py-6 border-y border-slate-200">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="newsletter"
                  checked={formData.newsletter}
                  onChange={handleChange}
                  className="w-4 h-4 rounded border-slate-300 text-primary-600"
                />
                <span className="text-sm text-slate-700">Chấp nhận</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                  className="w-4 h-4 rounded border-slate-300 text-primary-600"
                />
                <span className="text-sm text-slate-700">Hỗ trợ nếu bạn có nhu cầu</span>
              </label>
            </div>

            {/* Agreement Text */}
            <p className="text-xs text-slate-600 mb-6 py-4 border-b border-slate-200">
              Nhận tin từ website với lợi ích: Cập nhật xu hướng, Khuyến mại, Tìm hiểu kỹ hơn về sản phẩm và dịch vụ,
              Lời mời tham gia các chương trình khác. Để đơn giản từ chối nhận tin từ chúng tôi, vui lòng nhấp vào liên kết "Hủy đăng ký" trong bất kỳ email nào của chúng tôi.
            </p>

            {/* Submit Button */}
            <div className="flex justify-center">
              <button
                type="submit"
                disabled={loading}
                className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-12 rounded-lg flex items-center justify-center gap-2 transition-all duration-200"
              >
                {loading && <LoadingSpinner />}
                {loading ? 'Đang gửi...' : 'GỬI THÔNG TIN'}
              </button>
            </div>
          </form>

          <p className="text-center mt-6 text-slate-600">
            Đã có tài khoản?{' '}
            <a href="/login" className="text-primary-600 font-semibold hover:underline">
              Đăng nhập
            </a>
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-slate-900 text-white mt-12">
        <div className="container py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold mb-4">ĐĂNG KÝ NHÂN TIN KHUYẾN MẠI</h3>
              <p className="text-sm text-slate-400">Nhận thông tin cập nhật về sản phẩm mới và ưu đãi độc quyền</p>
            </div>
            <div>
              <h3 className="font-bold mb-4">KHÁM PHÁ</h3>
              <ul className="text-sm text-slate-400 space-y-2">
                <li><a href="#" className="hover:text-white">Về chúng tôi</a></li>
                <li><a href="#" className="hover:text-white">Tuyển dụng</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">VỀ OUTLET</h3>
              <ul className="text-sm text-slate-400 space-y-2">
                <li><a href="#" className="hover:text-white">Liên hệ</a></li>
                <li><a href="#" className="hover:text-white">Điều khoản dịch vụ</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">TRỢ GIÚP KHÁCH HÀNG</h3>
              <ul className="text-sm text-slate-400 space-y-2">
                <li><a href="#" className="hover:text-white">Chính sách</a></li>
                <li><a href="#" className="hover:text-white">Hoàn trả</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm text-slate-400">
            <p>CÔNG TY HOANGNHA COUPLE CO - MSNT: HPCD20248898</p>
          </div>
        </div>
      </div>
    </div>
  );
};
