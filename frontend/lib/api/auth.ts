import { apiClient } from './client';
import { AuthResponse, LoginCredentials, RegisterCredentials, User } from '@/types';

export const authApi = {
  register: async (credentials: RegisterCredentials) => {
    const response = await apiClient.post<AuthResponse>('/auth/register', credentials);
    if (response.data?.token) {
      apiClient.setToken(response.data.token);
    }
    return response;
  },

  login: async (credentials: LoginCredentials) => {
    const response = await apiClient.post<AuthResponse>('/auth/login', credentials);
    if (response.data?.token) {
      apiClient.setToken(response.data.token);
    }
    return response;
  },

  getProfile: async () => {
    return apiClient.get<User>('/auth/profile');
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
  },
};
