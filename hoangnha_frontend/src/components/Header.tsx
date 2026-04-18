import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Menu, X, Sun, Moon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCartStore } from '../stores/store';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const cartItems = useCartStore((state) => state.getItemCount());

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  const toggleDarkMode = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm-soft transition-colors">
      <div className="container flex justify-between items-center py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-600 to-secondary-600 flex items-center justify-center text-white text-lg font-bold group-hover:shadow-lg transition-all">
            HN
          </div>
          <span className="text-xl font-bold gradient-text hidden sm:inline">Hoàng Nhã</span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex gap-8 items-center">
          <Link to="/" className="text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors">
            Trang chủ
          </Link>
          <Link to="/products" className="text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors">
            Sản phẩm
          </Link>
          <Link to="/categories" className="text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors">
            Danh mục
          </Link>
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex gap-4 items-center">
          {/* Theme Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Cart */}
          <Link to="/cart" className="relative p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors group">
            <ShoppingCart size={24} className="text-slate-600 dark:text-slate-400 group-hover:text-primary-600 dark:group-hover:text-primary-400" />
            {cartItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-gradient-to-r from-secondary-500 to-secondary-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold shadow-lg">
                {cartItems}
              </span>
            )}
          </Link>

          {/* Auth */}
          {isAuthenticated ? (
            <div className="flex items-center gap-3 ml-4 pl-4 border-l border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white text-xs font-bold">
                  {user?.full_name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{user?.full_name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{user?.email}</p>
                </div>
              </div>
              <Link to="/profile" className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                <User size={20} className="text-slate-600 dark:text-slate-400" />
              </Link>
              <button
                onClick={handleLogout}
                className="btn-ghost text-sm px-3 py-1.5"
              >
                <LogOut size={16} />
                <span className="hidden sm:inline">Đăng xuất</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 ml-4 pl-4 border-l border-slate-200 dark:border-slate-700">
              <Link to="/login" className="btn-ghost text-sm px-3 py-1.5">
                Đăng nhập
              </Link>
              <Link to="/register" className="btn-primary text-sm px-3 py-1.5">
                Đăng ký
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Actions */}
        <div className="lg:hidden flex items-center gap-3">
          <button onClick={toggleDarkMode} className="p-2">
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <Link to="/cart" className="relative p-2">
            <ShoppingCart size={20} />
            {cartItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-secondary-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                {cartItems}
              </span>
            )}
          </Link>
          <button onClick={() => setIsOpen(!isOpen)} className="p-2">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 animate-slide-up">
          <nav className="container py-4 flex flex-col gap-4">
            <Link to="/" className="text-slate-600 dark:text-slate-400 hover:text-primary-600 font-medium py-2">
              Trang chủ
            </Link>
            <Link to="/products" className="text-slate-600 dark:text-slate-400 hover:text-primary-600 font-medium py-2">
              Sản phẩm
            </Link>
            <Link to="/categories" className="text-slate-600 dark:text-slate-400 hover:text-primary-600 font-medium py-2">
              Danh mục
            </Link>
            <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
              {isAuthenticated ? (
                <>
                  <Link to="/profile" className="block text-slate-600 dark:text-slate-400 hover:text-primary-600 font-medium py-2 mb-2">
                    Hồ sơ
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left text-slate-600 dark:text-slate-400 hover:text-primary-600 font-medium py-2"
                  >
                    Đăng xuất
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="block text-slate-600 dark:text-slate-400 hover:text-primary-600 font-medium py-2 mb-2">
                    Đăng nhập
                  </Link>
                  <Link to="/register" className="block text-slate-600 dark:text-slate-400 hover:text-primary-600 font-medium py-2">
                    Đăng ký
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
