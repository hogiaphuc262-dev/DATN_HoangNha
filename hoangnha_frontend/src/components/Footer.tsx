import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-slate-900 dark:bg-black text-slate-100 dark:text-slate-300 mt-20">
      {/* Main Footer */}
      <div className="container section py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold">
                HN
              </div>
              <h3 className="text-xl font-bold">Hoàng Nhã</h3>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Cửa hàng thời trang trực tuyến với những sản phẩm chất lượng cao, giá cả cạnh tranh, và dịch vụ khách hàng tuyệt vời.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-primary-600 flex items-center justify-center transition-colors">
                <Facebook size={16} />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-primary-600 flex items-center justify-center transition-colors">
                <Twitter size={16} />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-primary-600 flex items-center justify-center transition-colors">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-primary-600 flex items-center justify-center transition-colors">
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">Liên kết nhanh</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-primary-400 transition-colors">Trang chủ</Link></li>
              <li><Link to="/products" className="hover:text-primary-400 transition-colors">Sản phẩm</Link></li>
              <li><Link to="/categories" className="hover:text-primary-400 transition-colors">Danh mục</Link></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Về chúng tôi</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold text-lg mb-6">Hỗ trợ</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-primary-400 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Vận chuyển</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Trả hàng</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Chính sách bảo mật</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6">Liên hệ</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-primary-400 mt-1 flex-shrink-0" />
                <span>+84 (0) 123 456 789</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-primary-400 mt-1 flex-shrink-0" />
                <a href="mailto:info@hoangnh.com" className="hover:text-primary-400 transition-colors">info@hoangnh.com</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-primary-400 mt-1 flex-shrink-0" />
                <span>Hà Nội, Việt Nam</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-400">
              &copy; {new Date().getFullYear()} Hoàng Nhã Store. Tất cả quyền được bảo vệ.
            </p>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-primary-600 flex items-center justify-center transition-colors"
              aria-label="Scroll to top"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
