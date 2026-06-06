import React from 'react';

export const NotFound: React.FC = () => {
  return (
    <div className="container py-24">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
        <p className="text-2xl text-gray-600 mb-8">Trang không tìm thấy</p>
        <a href="/" className="btn-primary">
          Quay về trang chủ
        </a>
      </div>
    </div>
  );
};
