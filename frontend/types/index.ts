export type Role = 'ADMIN' | 'VENDOR' | 'CUSTOMER';

export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'BLOCKED';

export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';

export type CertificationStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: UserStatus;
  createdAt: string;
  vendorProfile?: VendorProfile;
}

export interface VendorProfile {
  id: string;
  userId: string;
  farmName: string;
  farmLocation: string;
  certificationStatus: CertificationStatus;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Produce {
  id: string;
  vendorId: string;
  name: string;
  description: string;
  price: number;
  category: string;
  certificationStatus: CertificationStatus;
  availableQuantity: number;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
  vendor?: VendorProfile;
}

export interface RentalSpace {
  id: string;
  vendorId: string;
  location: string;
  size: string;
  price: number;
  description?: string;
  isAvailable: boolean;
  createdAt: string;
  updatedAt: string;
  vendor?: VendorProfile;
}

export interface Order {
  id: string;
  userId: string;
  produceId: string;
  vendorId: string;
  quantity: number;
  totalPrice: number;
  status: OrderStatus;
  orderDate: string;
  updatedAt: string;
  produce?: Produce;
  vendor?: VendorProfile;
}

export interface CommunityPost {
  id: string;
  userId: string;
  postContent: string;
  postDate: string;
  updatedAt: string;
  user?: User;
}

export interface SustainabilityCert {
  id: string;
  vendorId: string;
  certifyingAgency: string;
  certificationDate: string;
  expiryDate?: string;
  status: CertificationStatus;
  documentUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: any;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
  role?: Role;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
