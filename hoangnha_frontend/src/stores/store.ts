import { create } from 'zustand';

interface User {
  _id: string;
  full_name: string;
  email: string;
  phone: string;
  role: string;
}

interface AuthStore {
  user: User | null;
  token: string | null;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!) : null,
  token: localStorage.getItem('token'),
  
  setUser: (user) => {
    set({ user });
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  },
  
  setToken: (token) => {
    set({ token });
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  },
  
  logout: () => {
    set({ user: null, token: null });
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  },
  
  isAuthenticated: () => {
    const token = localStorage.getItem('token');
    return !!token;
  }
}));

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category_id: string;
  images?: string[];
  stock: number;
}

interface ProductStore {
  products: Product[];
  selectedProduct: Product | null;
  loading: boolean;
  setProducts: (products: Product[]) => void;
  setSelectedProduct: (product: Product | null) => void;
  setLoading: (loading: boolean) => void;
}

export const useProductStore = create<ProductStore>((set) => ({
  products: [],
  selectedProduct: null,
  loading: false,
  setProducts: (products) => set({ products }),
  setSelectedProduct: (product) => set({ selectedProduct: product }),
  setLoading: (loading) => set({ loading }),
}));

interface CartItem {
  product_id: string;
  quantity: number;
  price: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateItem: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')!) : [],
  
  addItem: (item) => {
    const state = get();
    const existingItem = state.items.find(i => i.product_id === item.product_id);
    
    if (existingItem) {
      const updated = state.items.map(i =>
        i.product_id === item.product_id
          ? { ...i, quantity: i.quantity + item.quantity }
          : i
      );
      set({ items: updated });
      localStorage.setItem('cart', JSON.stringify(updated));
    } else {
      const updated = [...state.items, item];
      set({ items: updated });
      localStorage.setItem('cart', JSON.stringify(updated));
    }
  },
  
  removeItem: (productId) => {
    const filtered = get().items.filter(i => i.product_id !== productId);
    set({ items: filtered });
    localStorage.setItem('cart', JSON.stringify(filtered));
  },
  
  updateItem: (productId, quantity) => {
    const updated = get().items.map(i =>
      i.product_id === productId ? { ...i, quantity } : i
    ).filter(i => i.quantity > 0);
    set({ items: updated });
    localStorage.setItem('cart', JSON.stringify(updated));
  },
  
  clearCart: () => {
    set({ items: [] });
    localStorage.setItem('cart', JSON.stringify([]));
  },
  
  getTotal: () => {
    return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
  },
  
  getItemCount: () => {
    return get().items.reduce((count, item) => count + item.quantity, 0);
  }
}));
