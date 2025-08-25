import axios from 'axios';
import { useAuthStore } from '@/store/authStore';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    try {
      const { token } = useAuthStore.getState();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.log('No auth token available');
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle token refresh
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { logout, refreshToken } = useAuthStore.getState();
    
    if (error.response?.status === 401) {
      // Token expired, try to refresh
      if (refreshToken) {
        try {
          const response = await axios.post(`${API_URL}/auth/refresh`, {
            refreshToken,
          });
          
          const { token: newToken, refreshToken: newRefreshToken, user } = response.data;
          useAuthStore.getState().login(user, newToken, newRefreshToken);
          
          // Retry original request
          error.config.headers.Authorization = `Bearer ${newToken}`;
          return apiClient.request(error.config);
        } catch (refreshError) {
          // Refresh failed, logout user
          logout();
        }
      } else {
        // No refresh token, logout user
        logout();
      }
    }
    
    return Promise.reject(error);
  }
);

export default apiClient;
