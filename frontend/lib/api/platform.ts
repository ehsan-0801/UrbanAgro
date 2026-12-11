import { apiClient } from './client';
import {
  CommunityPost,
  Order,
  PaginatedResponse,
  PlantTracking,
  Produce,
  Rental,
  RentalSpace,
  SustainabilityCert,
  VendorProfile,
} from '@/types';

type Query = Record<string, string | number | boolean | undefined>;

export const platformApi = {
  products: (params?: Query) =>
    apiClient.get<PaginatedResponse<Produce>>('/products', params),
  myProducts: (params?: Query) =>
    apiClient.get<PaginatedResponse<Produce>>('/products/mine', params),
  createProduct: (data: Partial<Produce>) =>
    apiClient.post<Produce>('/products', data),
  updateProduct: (id: string, data: Partial<Produce>) =>
    apiClient.put<Produce>(`/products/${id}`, data),
  deleteProduct: (id: string) => apiClient.delete<{ id: string }>(`/products/${id}`),

  createOrder: (data: { produceId: string; quantity: number }) =>
    apiClient.post<Order>('/orders', data),
  orders: (params?: Query) => apiClient.get<PaginatedResponse<Order>>('/orders', params),
  updateOrderStatus: (id: string, status: Order['status']) =>
    apiClient.patch<Order>(`/orders/${id}/status`, { status }),

  rentalSpaces: (params?: Query) =>
    apiClient.get<PaginatedResponse<RentalSpace>>('/rental-spaces', params),
  createRentalSpace: (data: Partial<RentalSpace>) =>
    apiClient.post<RentalSpace>('/rental-spaces', data),
  bookRentalSpace: (id: string, data: { startDate: string; endDate: string }) =>
    apiClient.post<Rental>(`/rental-spaces/${id}/book`, data),
  rentalHistory: (params?: Query) =>
    apiClient.get<PaginatedResponse<Rental>>('/rental-spaces/history/me', params),

  posts: (params?: Query) =>
    apiClient.get<PaginatedResponse<CommunityPost>>('/community-posts', params),
  createPost: (data: { postContent: string }) =>
    apiClient.post<CommunityPost>('/community-posts', data),
  updatePost: (id: string, data: { postContent: string }) =>
    apiClient.put<CommunityPost>(`/community-posts/${id}`, data),
  deletePost: (id: string) =>
    apiClient.delete<{ id: string }>(`/community-posts/${id}`),

  certifications: (params?: Query) =>
    apiClient.get<PaginatedResponse<SustainabilityCert>>('/certifications', params),
  managedCertifications: (params?: Query) =>
    apiClient.get<PaginatedResponse<SustainabilityCert>>('/certifications/manage', params),
  submitCertification: (data: {
    certifyingAgency: string;
    certificationDate: string;
    expiryDate?: string;
    documentUrl?: string;
  }) => apiClient.post<SustainabilityCert>('/certifications', data),
  updateCertificationStatus: (id: string, status: SustainabilityCert['status']) =>
    apiClient.patch<SustainabilityCert>(`/certifications/${id}/status`, { status }),

  vendors: (params?: Query) =>
    apiClient.get<PaginatedResponse<VendorProfile>>('/vendors', params),
  createVendorProfile: (data: {
    farmName: string;
    farmLocation: string;
    description?: string;
  }) => apiClient.post<VendorProfile>('/vendors/profile', data),
  updateVendorProfile: (data: {
    farmName?: string;
    farmLocation?: string;
    description?: string;
  }) => apiClient.put<VendorProfile>('/vendors/profile', data),
  manageVendor: (
    id: string,
    data: { certificationStatus?: VendorProfile['certificationStatus']; userStatus?: string }
  ) => apiClient.patch<VendorProfile>(`/vendors/${id}/manage`, data),

  plants: (params?: Query) => apiClient.get<PaginatedResponse<PlantTracking>>('/plants', params),
  createPlant: (data: {
    rentalId: string;
    plantName: string;
    plantType: string;
    plantedDate: string;
    healthStatus?: string;
    growthStage?: string;
    notes?: string;
  }) => apiClient.post<PlantTracking>('/plants', data),
};
