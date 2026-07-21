import api from './api';

export const evidenceService = {
  create: async (formData: FormData) => {
    const { data } = await api.post('/evidence', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },

  getAll: async () => {
    const { data } = await api.get('/evidence');
    return data;
  },

  getById: async (id: string) => {
    const { data } = await api.get(`/evidence/${id}`);
    return data;
  },

  getByCaseId: async (caseId: string) => {
    const { data } = await api.get(`/evidence/case/${caseId}`);
    return data;
  },

  update: async (id: string, formData: FormData) => {
    const { data } = await api.put(`/evidence/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },

  delete: async (id: string) => {
    const { data } = await api.delete(`/evidence/${id}`);
    return data;
  },
};