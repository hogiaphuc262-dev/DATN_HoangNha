import api from '../lib/api';

// Auth Services
export const authService = {
  register: async (name: string, email: string, password: string, confirmPassword: string, phone: string) => {
    return api.post('/user/register', { name, email, password, confirmPassword, phone });
  },
  
  login: async (email: string, password: string) => {
    return api.post('/user/login', { email, password });
  },
  
  getProfile: async () => {
    return api.get('/user/profile');
  },
  
  updateProfile: async (data: any) => {
    return api.put('/user/profile', data);
  }
};

// Product Services
export const productService = {
  getAll: async () => {
    return api.get('/product');
  },
  
  getById: async (id: string) => {
    return api.get(`/product/${id}`);
  },
  
  search: async (query: string) => {
    return api.get(`/product/search?q=${query}`);
  },
  
  create: async (data: any) => {
    return api.post('/product', data);
  },
  
  update: async (id: string, data: any) => {
    return api.put(`/product/${id}`, data);
  },
  
  delete: async (id: string) => {
    return api.delete(`/product/${id}`);
  }
};

// Category Services
export const categoryService = {
  getAll: async () => {
    return api.get('/category');
  },
  
  getById: async (id: string) => {
    return api.get(`/category/${id}`);
  }
};

// Cart Services
export const cartService = {
  getCart: async () => {
    return api.get('/cart');
  },
  
  addToCart: async (productId: string, quantity: number) => {
    return api.post('/cart/add', { product_id: productId, quantity });
  },
  
  updateCartItem: async (productId: string, quantity: number) => {
    return api.put('/cart/update', { product_id: productId, quantity });
  },
  
  removeCartItem: async (productId: string) => {
    return api.delete('/cart/remove', { data: { product_id: productId } });
  },
  
  clearCart: async () => {
    return api.delete('/cart/clear');
  }
};

// Order Services
export const orderService = {
  getAll: async () => {
    return api.get('/order');
  },
  
  getById: async (id: string) => {
    return api.get(`/order/${id}`);
  },
  
  create: async (data: any) => {
    return api.post('/order', data);
  },
  
  updateStatus: async (id: string, status: string) => {
    return api.put(`/order/${id}`, { status });
  }
};

// Review Services
export const reviewService = {
  getByProduct: async (productId: string) => {
    return api.get(`/review/product/${productId}`);
  },
  
  create: async (productId: string, rating: number, comment: string) => {
    return api.post('/review', { product_id: productId, rating, comment });
  }
};
