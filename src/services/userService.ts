import api from './api';

export interface CreateUserPayload {
  email: string;
  password: string;
  fullName: string;
  badgeNumber: string;
  role?: string;
  agencyDepartment?: string;
  contactPhone?: string;
  isActive?: boolean;
  isVerified?: boolean;
}

export const userService = {
  getAll: async () => {
    const { data } = await api.get('/users');
    return data;
  },

  getById: async (id: string) => {
    const { data } = await api.get(`/users/${id}`);
    return data;
  },

  create: async (payload: CreateUserPayload) => {
    const { data } = await api.post('/users', payload);
    return data;
  },

  update: async (id: string, payload: Partial<CreateUserPayload>) => {
    const { data } = await api.put(`/users/${id}`, payload);
    return data;
  },

  delete: async (id: string) => {
    const { data } = await api.delete(`/users/${id}`);
    return data;
  },
};