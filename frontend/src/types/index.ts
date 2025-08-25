// User types
export interface User {
  id: number;
  name: string;
  email: string;
  address?: string;
  role: 'admin' | 'user' | 'store_owner';
  created_at: string;
  updated_at: string;
}

// Store types
export interface Store {
  id: number;
  name: string;
  email: string;
  address: string;
  owner_id?: number;
  created_at: string;
  updated_at: string;
  average_rating?: number;
  user_rating?: number;
  total_ratings?: number;
}

// Rating types
export interface Rating {
  id: number;
  user_id: number;
  store_id: number;
  rating: number;
  created_at: string;
  updated_at: string;
  user?: {
    name: string;
    email: string;
  };
}

// Auth types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  address?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data?: {
    user: User;
    token: string;
    refreshToken: string;
  };
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

// Dashboard stats
export interface DashboardStats {
  totalUsers: number;
  totalStores: number;
  totalRatings: number;
  averageRating: number;
}

// Store rating request
export interface RateStoreRequest {
  rating: number;
}
