import api from './api';

export interface RegisterPayload {
  email: string;
  password: string;
  fullName: string;
  badgeNumber: string;
  agencyDepartment?: string;
  contactPhone?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface User {
  id: string;
  email: string;
  role: string;
  fullName: string;
  badgeNumber: string;
  agencyDepartment?: string;
  contactPhone?: string;
  isVerified: boolean;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: User;
  userId?: string;
}

export const authService = {
  register: async (payload: RegisterPayload): Promise<AuthResponse> => {
    const { data } = await api.post('/auth/register', payload);
    return data;
  },

  login: async (payload: LoginPayload): Promise<AuthResponse> => {
    const { data } = await api.post('/auth/login', payload);
    return data;
  },

  verifyEmail: async (email: string, otp: string): Promise<AuthResponse> => {
    const { data } = await api.post('/auth/verify-otp', { email, otp });
    return data;
  },

  forgotPassword: async (email: string): Promise<AuthResponse> => {
    const { data } = await api.post('/auth/forgot-password', { email });
    return data;
  },

  resetPassword: async (email: string, token: string, newPassword: string): Promise<AuthResponse> => {
    const { data } = await api.post('/auth/reset-password', { email, token, newPassword });
    return data;
  },
};