import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI, orderAPI } from '@/lib/api';

export interface User {
  id: string;
  email: string;
  role: 'admin' | 'staff' | 'user' | 'wholesaler';
  firstName?: string;
  lastName?: string;
  companyName?: string;
  gstNumber?: string;
  isVerified: boolean;
}

export interface Order {
  id: string;
  userId: string;
  items: { productId: string; name: string; price: number; quantity: number; image: string }[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  orderStatus: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  createdAt: string;
  shippingAddress: {
    name: string;
    address: string;
    city: string;
    state: string;
    zip: string;
  };
  isWholesaleOrder?: boolean;
  wholesaleDiscount?: number;
}

interface AuthContextType {
  user: User | null;
  orders: Order[];
  isLoading: boolean;
  token: string | null;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string; requiresVerification?: boolean }>;
  register: (data: {
    email: string;
    password: string;
    role: string;
    firstName?: string;
    lastName?: string;
    companyName?: string;
    gstNumber?: string;
  }) => Promise<{ success: boolean; message?: string; data?: { token?: string; user?: User } }>;
  verifyOTP: (email: string, otp: string) => Promise<{ success: boolean; message?: string }>;
  resendOTP: (email: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  fetchOrders: () => Promise<void>;
  addOrder: (orderData: any) => Promise<{ success: boolean; message?: string }>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    // Load token and user from localStorage
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    
    if (savedToken && savedUser) {
      setToken(savedToken);
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error('Failed to load user');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response: any = await authAPI.login({ email, password });
      
      if (response.success) {
        const { token: authToken, user: userData } = response.data;
        setToken(authToken);
        setUser(userData);
        localStorage.setItem('token', authToken);
        localStorage.setItem('user', JSON.stringify(userData));
        return { success: true };
      }
      return { success: false, message: response.message };
    } catch (error: any) {
      console.error('Login error:', error);
      return {
        success: false,
        message: error.message || 'Login failed',
        requiresVerification: error.requiresVerification,
      };
    }
  };

  const register = async (data: {
    email: string;
    password: string;
    role: string;
    firstName?: string;
    lastName?: string;
    companyName?: string;
    gstNumber?: string;
  }) => {
    try {
      const response: any = await authAPI.register(data);
      
      // Check if auto-verified (development mode) and has token
      if (response.success && response.data?.token && response.data?.user) {
        const { token: authToken, user: userData } = response.data;
        setToken(authToken);
        setUser(userData);
        localStorage.setItem('token', authToken);
        localStorage.setItem('user', JSON.stringify(userData));
      }
      
      return { 
        success: response.success, 
        message: response.message,
        data: response.data 
      };
    } catch (error: any) {
      console.error('Registration error:', error);
      return { success: false, message: error.message || 'Registration failed' };
    }
  };

  const verifyOTP = async (email: string, otp: string) => {
    try {
      const response: any = await authAPI.verifyOTP({ email, otp });
      
      if (response.success) {
        const { token: authToken, user: userData } = response.data;
        setToken(authToken);
        setUser(userData);
        localStorage.setItem('token', authToken);
        localStorage.setItem('user', JSON.stringify(userData));
        return { success: true, message: response.message };
      }
      return { success: false, message: response.message };
    } catch (error: any) {
      console.error('OTP verification error:', error);
      return { success: false, message: error.message || 'Verification failed' };
    }
  };

  const resendOTP = async (email: string) => {
    try {
      const response: any = await authAPI.resendOTP({ email });
      return { success: response.success, message: response.message };
    } catch (error: any) {
      console.error('Resend OTP error:', error);
      return { success: false, message: error.message || 'Failed to resend OTP' };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setOrders([]);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const fetchOrders = async () => {
    if (!user) return;
    
    try {
      const response: any = await orderAPI.getOrders();
      if (response.success) {
        setOrders(response.data);
      }
    } catch (error) {
      console.error('Fetch orders error:', error);
    }
  };

  const addOrder = async (orderData: any) => {
    if (!user) return { success: false, message: 'User not authenticated' };
    
    try {
      const response: any = await orderAPI.createOrder(orderData);
      if (response.success) {
        await fetchOrders();
        return { success: true, message: response.message };
      }
      return { success: false, message: response.message };
    } catch (error: any) {
      console.error('Create order error:', error);
      return { success: false, message: error.message || 'Failed to create order' };
    }
  };

  const refreshUser = async () => {
    if (!token) return;
    
    try {
      const response: any = await authAPI.getCurrentUser();
      if (response.success) {
        setUser(response.data.user);
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
    } catch (error) {
      console.error('Refresh user error:', error);
    }
  };

  // Fetch orders when user logs in
  useEffect(() => {
    if (user && token) {
      fetchOrders();
    }
  }, [user, token]);

  return (
    <AuthContext.Provider
      value={{
        user,
        orders,
        isLoading,
        token,
        login,
        register,
        verifyOTP,
        resendOTP,
        logout,
        fetchOrders,
        addOrder,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
