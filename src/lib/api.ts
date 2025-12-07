import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle responses and errors
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error.response?.data || error.message);
  }
);

// Auth APIs
export const authAPI = {
  register: (data: {
    email: string;
    password: string;
    role: string;
    firstName?: string;
    lastName?: string;
    companyName?: string;
    gstNumber?: string;
  }) => api.post('/auth/register', data),

  verifyOTP: (data: { email: string; otp: string }) =>
    api.post('/auth/verify-otp', data),

  resendOTP: (data: { email: string }) => api.post('/auth/resend-otp', data),

  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),

  getCurrentUser: () => api.get('/auth/me'),

  updateProfile: (data: any) => api.put('/auth/profile', data),
};

// Product APIs
export const productAPI = {
  getAllProducts: (params?: any) => api.get('/products', { params }),

  getProductById: (id: string) => api.get(`/products/${id}`),

  createProduct: (data: any) => api.post('/products', data),

  updateProduct: (id: string, data: any) => api.put(`/products/${id}`, data),

  deleteProduct: (id: string) => api.delete(`/products/${id}`),

  bulkCreateProducts: (products: any[]) =>
    api.post('/products/bulk', { products }),
};

// Order APIs
export const orderAPI = {
  createOrder: (data: any) => api.post('/orders', data),

  getOrders: () => api.get('/orders'),

  getOrderById: (id: string) => api.get(`/orders/${id}`),

  updateOrderStatus: (id: string, data: { orderStatus?: string; paymentStatus?: string }) =>
    api.put(`/orders/${id}/status`, data),
};

// Analytics APIs
export const analyticsAPI = {
  getSalesAnalytics: () => api.get('/analytics/sales'),

  getRevenueChart: (days?: number) =>
    api.get('/analytics/revenue-chart', { params: { days } }),

  getTopProducts: (limit?: number) =>
    api.get('/analytics/top-products', { params: { limit } }),

  getUserStats: () => api.get('/analytics/user-stats'),
};

export default api;
