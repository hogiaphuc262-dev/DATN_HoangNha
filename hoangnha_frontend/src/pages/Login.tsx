import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { LoadingSpinner } from '../components/Loading';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authService.login(email, password);
      login(response.data.user, response.data.token);
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Đăng nhập thất bại');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-login-pink">
      {/* Main Login Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8 max-w-7xl mx-auto">
        {/* Left Side - Empty or Products Grid */}
        <div className="lg:col-span-2">
          {/* NEW ARRIVAL Section */}
          <div className="mb-12">
            <h2 className="text-center text-2xl font-bold text-slate-900 mb-8">NEW ARRIVAL</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                <div key={item} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <div className="aspect-square bg-gradient-to-br from-pink-100 to-pink-50 flex items-center justify-center">
                    <div className="text-slate-300 text-sm">Product Image</div>
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-slate-600 mb-1">Sản phẩm {item}</p>
                    <p className="text-sm font-bold text-slate-900">500.000đ</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-lg p-8 sticky top-8">
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-slate-900 mb-2">Đăng Nhập</h1>
              <p className="text-sm text-slate-600">Chào mừng quay lại</p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded text-xs">
                {error}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Field */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type="email"
                    className="w-full pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-2">Mật khẩu</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="w-full pl-10 pr-10 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Nhập mật khẩu"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-300" />
                  <span className="text-slate-600">Ghi nhớ tôi</span>
                </label>
                <a href="#" className="text-slate-600 hover:text-slate-900">
                  Quên mật khẩu?
                </a>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2 rounded-lg flex items-center justify-center gap-2 transition-all duration-200 text-sm"
              >
                {loading && <LoadingSpinner />}
                {loading ? 'Đang đăng nhập...' : 'UPDATE'}
              </button>
            </form>

            {/* Sign Up Link */}
            <p className="text-center text-xs text-slate-600 mt-4">
              Chưa có tài khoản?{' '}
              <Link to="/register" className="font-bold text-slate-900 hover:underline">
                Đăng ký ngay
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-slate-900 text-white mt-12">
        <div className="max-w-7xl mx-auto px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
            <div>
              <h3 className="font-bold mb-4">ĐĂNG KÝ NHÂN TIN KHUYẾN MẠI</h3>
              <p className="text-xs text-slate-400">Nhận thông tin cập nhật về sản phẩm mới và ưu đãi độc quyền</p>
            </div>
            <div>
              <h3 className="font-bold mb-4">KHÁM PHÁ</h3>
              <ul className="text-xs text-slate-400 space-y-2">
                <li><a href="#" className="hover:text-white">Về chúng tôi</a></li>
                <li><a href="#" className="hover:text-white">Tuyển dụng</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">VỀ OUTLET</h3>
              <ul className="text-xs text-slate-400 space-y-2">
                <li><a href="#" className="hover:text-white">Liên hệ</a></li>
                <li><a href="#" className="hover:text-white">Điều khoản dịch vụ</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">TRỢ GIÚP</h3>
              <ul className="text-xs text-slate-400 space-y-2">
                <li><a href="#" className="hover:text-white">Chính sách</a></li>
                <li><a href="#" className="hover:text-white">Hoàn trả</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">HỖ TRỢ KHÁCH HÀNG</h3>
              <ul className="text-xs text-slate-400 space-y-2">
                <li><a href="#" className="hover:text-white">Câu hỏi thường gặp</a></li>
                <li><a href="#" className="hover:text-white">Liên hệ chúng tôi</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-xs text-slate-400">
            <p>CÔNG TY HOANGNHA COUPLE CO - MSNT: HPCD20248898</p>
          </div>
        </div>
      </div>
    </div>
  );
};
