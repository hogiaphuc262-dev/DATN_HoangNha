import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../services/api';
import { useCartStore } from '../stores/store';
import { Loading } from '../components/Loading';
import { ShoppingCart, Search, Filter } from 'lucide-react';

export const Products: React.FC = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [sortBy, setSortBy] = useState('popular');
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productService.getAll();
        setProducts(response.data);
        setFilteredProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    let searched = products.filter((product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Sort products
    if (sortBy === 'price-low') {
      searched = searched.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      searched = searched.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      searched = searched.reverse();
    }

    setFilteredProducts(searched);
  }, [searchQuery, products, sortBy]);

  const handleAddToCart = (product: any) => {
    addItem({
      product_id: product._id,
      quantity: 1,
      price: product.price,
    });
  };

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <section className="container section">
        <h1 className="text-display mb-4">Danh sách sản phẩm</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Khám phá các bộ sưu tập thời trang độc quyền của chúng tôi
        </p>
      </section>

      {/* Search & Filter */}
      <section className="container mb-12">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search Bar */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Tìm kiếm sản phẩm..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-12 py-3 text-lg"
            />
          </div>

          {/* Sort */}
          <div className="relative min-w-[200px]">
            <Filter size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input pl-12 py-3 appearance-none cursor-pointer pr-10 bg-right"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                backgroundPosition: 'right 1rem center',
                backgroundRepeat: 'no-repeat',
              }}
            >
              <option value="popular">Phổ biến nhất</option>
              <option value="newest">Mới nhất</option>
              <option value="price-low">Giá: Thấp đến Cao</option>
              <option value="price-high">Giá: Cao đến Thấp</option>
            </select>
          </div>
        </div>

        {/* Results count */}
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-4">
          Hiển thị <span className="font-bold text-slate-900 dark:text-slate-100">{filteredProducts.length}</span> sản phẩm
        </p>
      </section>

      {/* Products Grid */}
      <section className="container pb-20">
        {filteredProducts.length > 0 ? (
          <div className="grid-auto">
            {filteredProducts.map((product) => (
              <div key={product._id} className="card-hover group mb-4">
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

                <div className="flex justify-between items-end mb-4">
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
                  className="block w-full py-2 text-center btn-outline text-sm"
                >
                  Xem chi tiết
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <p className="text-2xl text-slate-600 dark:text-slate-400 mb-4">
              Không tìm thấy sản phẩm nào
            </p>
            <button
              onClick={() => setSearchQuery('')}
              className="btn-primary"
            >
              Xóa bộ lọc
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
