import { apiClient } from './api';
import { Store, RateStoreRequest } from '@/types';

export const storeService = {
  getStores: async (params?: {
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    order?: 'asc' | 'desc';
  }) => {
    const queryParams = new URLSearchParams();
    
    if (params?.search) queryParams.append('search', params.search);
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.sortBy) queryParams.append('sortBy', params.sortBy);
    if (params?.order) queryParams.append('order', params.order);

    const response = await apiClient.get(`/stores?${queryParams.toString()}`);
    return response.data;
  },

  getStore: async (storeId: number) => {
    const response = await apiClient.get(`/stores/${storeId}`);
    return response.data;
  },

  rateStore: async (storeId: number, rating: number) => {
    const response = await apiClient.post(`/stores/${storeId}/rate`, { rating });
    return response.data;
  }
};
