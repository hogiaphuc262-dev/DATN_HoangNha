import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { authService, orderService } from '../services/api';
import { Loading } from '../components/Loading';

export const Profile: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
  });

  useEffect(() => {
    const fetchData = async () => {
      if (!isAuthenticated) return;

      try {
        // Fetch profile
        const profileResponse = await authService.getProfile();
        setProfile(profileResponse.data);
        setFormData({
          full_name: profileResponse.data.full_name,
          email: profileResponse.data.email,
          phone: profileResponse.data.phone,
        });

        // Fetch orders
        try {
          const ordersResponse = await orderService.getAll();
          setOrders(ordersResponse.data || []);
        } catch (err) {
          console.log('No orders');
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [isAuthenticated]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await authService.updateProfile(formData);
      setProfile(formData);
      setEditMode(false);
      alert('Cập nhật hồ sơ thành công');
    } catch (error) {
      alert('Lỗi cập nhật hồ sơ');
    }
  };

  if (loading) return <Loading />;

  if (!isAuthenticated) {
    return (
      <div className="container py-12 text-center">
        <p className="text-xl text-gray-600 mb-4">Vui lòng đăng nhập</p>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold mb-8">Hồ sơ cá nhân</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Info */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Thông tin cá nhân</h2>
              <button
                onClick={() => setEditMode(!editMode)}
                className="btn-primary text-sm"
              >
                {editMode ? 'Hủy' : 'Chỉnh sửa'}
              </button>
            </div>

            {editMode ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Họ tên</label>
                  <input
                    type="text"
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleChange}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Số điện thoại</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="input"
                  />
                </div>
                <button type="submit" className="btn-primary w-full">
                  Lưu thay đổi
                </button>
              </form>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Họ tên</label>
                  <p className="text-lg">{profile?.full_name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Email</label>
                  <p className="text-lg">{profile?.email}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Số điện thoại</label>
                  <p className="text-lg">{profile?.phone}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Vai trò</label>
                  <p className="text-lg capitalize">{profile?.role}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="space-y-4">
          <div className="card">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Tổng đơn hàng</h3>
            <p className="text-3xl font-bold text-primary">{orders.length}</p>
          </div>
          <div className="card">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Trạng thái</h3>
            <p className="text-lg capitalize px-3 py-1 bg-green-100 text-green-700 rounded w-fit">
              Đang hoạt động
            </p>
          </div>
        </div>
      </div>

      {/* Orders */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Lịch sử đơn hàng</h2>
        {orders.length > 0 ? (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="card">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Mã đơn</p>
                    <p className="font-bold">{order._id.slice(0, 8)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Ngày đặt</p>
                    <p className="font-bold">
                      {new Date(order.created_at).toLocaleDateString('vi-VN')}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Tổng tiền</p>
                    <p className="font-bold text-primary">
                      {order.total_amount?.toLocaleString('vi-VN')}₫
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Trạng thái</p>
                    <p className="capitalize px-3 py-1 bg-blue-100 text-blue-700 rounded w-fit text-sm">
                      {order.status || 'pending'}
                    </p>
                  </div>
                  <div className="flex items-end">
                    <button className="btn-outline text-sm">
                      Chi tiết
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <p className="text-gray-600">Chưa có đơn hàng</p>
          </div>
        )}
      </div>
    </div>
  );
};
