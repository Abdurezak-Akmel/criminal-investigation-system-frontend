import api from './api';

export const chainService = {
  getByEvidenceId: async (evidenceId: string) => {
    const { data } = await api.get(`/chain-of-custody/evidence/${evidenceId}`);
    return data;
  },

  getById: async (id: string) => {
    const { data } = await api.get(`/chain-of-custody/${id}`);
    return data;
  },

  getAll: async () => {
    const { data } = await api.get('/chain-of-custody');
    return data;
  },
};