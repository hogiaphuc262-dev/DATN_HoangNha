import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productService, reviewService } from '../services/api';
import { useCartStore } from '../stores/store';
import { Loading } from '../components/Loading';
import { Star, ShoppingCart } from 'lucide-react';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<any>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (id) {
          const productResponse = await productService.getById(id);
          setProduct(productResponse.data);

          // Fetch reviews
          try {
            const reviewsResponse = await reviewService.getByProduct(id);
            setReviews(reviewsResponse.data || []);
          } catch (err) {
            console.log('No reviews yet');
          }
        }
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addItem({
        product_id: product._id,
        quantity: quantity,
        price: product.price,
      });
      // You can add a toast notification here
      alert(`Đã thêm ${quantity} sản phẩm vào giỏ hàng`);
    }
  };

  if (loading) return <Loading />;
  if (!product) return <div className="container py-12 text-center">Sản phẩm không tìm thấy</div>;

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : 0;

  return (
    <div className="container py-12">
      <button
        onClick={() => navigate('/products')}
        className="mb-4 text-primary hover:underline"
      >
        ← Quay lại
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Image */}
        <div className="bg-light rounded-lg flex items-center justify-center h-96 overflow-hidden">
          {product.images?.[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-gray-400 text-2xl">No Image</div>
          )}
        </div>

        {/* Info */}
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

          <div className="flex items-center gap-2 mb-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className={i < Math.round(Number(avgRating)) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                />
              ))}
            </div>
            <span className="text-gray-600">
              ({avgRating} - {reviews.length} đánh giá)
            </span>
          </div>

          <p className="text-gray-600 mb-6">{product.description}</p>

          <div className="bg-light p-6 rounded-lg mb-6">
            <p className="text-5xl font-bold text-primary mb-4">
              {product.price.toLocaleString('vi-VN')}₫
            </p>
            <p className="text-lg mb-4">
              Kho: <span className="font-bold text-green-600">{product.stock} sản phẩm</span>
            </p>

            <div className="flex gap-4 mb-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 border rounded hover:bg-light"
                >
                  -
                </button>
                <input
                  type="number"
                  min="1"
                  max={product.stock}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.min(product.stock, Math.max(1, parseInt(e.target.value))))}
                  className="w-16 text-center border rounded px-2 py-2"
                />
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="px-4 py-2 border rounded hover:bg-light"
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="btn-primary w-full flex items-center justify-center gap-2 py-3"
            >
              <ShoppingCart size={20} />
              Thêm vào giỏ hàng
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      {reviews.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Đánh giá từ khách hàng</h2>
          <div className="space-y-4">
            {reviews.map((review, index) => (
              <div key={index} className="card">
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                    />
                  ))}
                </div>
                <p className="text-gray-800">{review.comment}</p>
                <p className="text-sm text-gray-500 mt-2">
                  {review.user?.full_name} - {new Date(review.created_at).toLocaleDateString('vi-VN')}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
