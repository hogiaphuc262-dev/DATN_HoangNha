import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../services/api';
import { useCartStore } from '../stores/store';
import { Loading } from '../components/Loading';
import { ShoppingCart, Zap, TrendingUp, Award } from 'lucide-react';

export const Home: React.FC = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productService.getAll();
        setProducts(response.data.slice(0, 8));
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product: any) => {
    addItem({
      product_id: product._id,
      quantity: 1,
      price: product.price,
    });
  };

  if (loading) return <Loading />;

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-500 to-secondary-600 text-white py-20 lg:py-32">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -ml-48 -mb-48"></div>
        
        <div className="container relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-display mb-6 font-bold leading-tight">
              Khám phá thế giới thời trang
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Tìm kiếm những bộ trang phục tuyệt vời với chất lượng cao, giá cả hợp lý, và phong cách độc đáo.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link to="/products" className="btn-primary bg-white text-primary-600 hover:bg-slate-100 text-lg px-8 py-4">
                <ShoppingCart size={20} />
                Mua sắm ngay
              </Link>
              <a href="#featured" className="btn-outline border-white text-white hover:bg-white/10 text-lg px-8 py-4">
                Xem bộ sưu tập
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container section">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Zap, title: 'Giao hàng nhanh', desc: '2-3 ngày giao hàng tron toàn quốc' },
            { icon: Award, title: 'Chất lượng cao', desc: 'Sản phẩm chứng thực, chất lượng đảm bảo' },
            { icon: TrendingUp, title: 'Giá tốt nhất', desc: 'So sánh giá và chúng tôi sẽ giảm hơn nữa' },
          ].map((feature, i) => (
            <div key={i} className="card text-center hover:shadow-lg-soft hover:-translate-y-1 transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-600 to-secondary-600 mx-auto mb-4 flex items-center justify-center text-white">
                <feature.icon size={32} />
              </div>
              <h3 className="text-h3 mb-2">{feature.title}</h3>
              <p className="text-slate-600 dark:text-slate-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container section" id="featured">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-h2 mb-2">Sản phẩm nổi bật</h2>
            <p className="text-slate-600 dark:text-slate-400">Những bộ sưu tập mới nhất từ các nhãn hàng hàng đầu</p>
          </div>
          <Link to="/products" className="btn-secondary text-sm hidden sm:flex">
            Xem tất cả
          </Link>
        </div>

        <div className="grid-auto">
          {products.map((product) => (
            <div key={product._id} className="card-hover group">
              <div className="mb-4 bg-slate-100 dark:bg-slate-800 rounded-2xl h-56 flex items-center justify-center overflow-hidden relative">
                {product.images?.[0] ? (
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="text-slate-400">No Image</div>
                )}
                {product.stock === 0 && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="text-white font-bold">Hết hàng</span>
                  </div>
                )}
              </div>
              
              <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:gradient-text transition-all">
                {product.name}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-2">
                {product.description}
              </p>

              <div className="flex justify-between items-end">
                <div>
                  <p className="text-2xl font-bold gradient-text">
                    {product.price.toLocaleString('vi-VN')}₫
                  </p>
                  {product.stock > 0 && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Còn {product.stock} sản phẩm
                    </p>
                  )}
                </div>
                <button
                  onClick={() => handleAddToCart(product)}
                  disabled={product.stock === 0}
                  className="w-12 h-12 rounded-full bg-gradient-to-r from-primary-600 to-secondary-600 text-white flex items-center justify-center hover:shadow-lg disabled:opacity-50 transition-all"
                >
                  <ShoppingCart size={20} />
                </button>
              </div>

              <Link
                to={`/product/${product._id}`}
                className="block w-full mt-4 py-2 text-center btn-outline text-sm"
              >
                Xem chi tiết
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container section">
        <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-3xl p-12 text-white text-center">
          <h2 className="text-h2 mb-4">Hãy theo dõi chúng tôi</h2>
          <p className="text-lg mb-8 text-white/90">
            Nhận thông báo về sản phẩm mới, khuyến mãi độc quyền và những mẹo thời trang từ chúng tôi.
          </p>
          <div className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Nhập email của bạn..."
              className="flex-1 px-6 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="btn-primary bg-white text-primary-600 hover:bg-slate-100">
              Đăng ký
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
