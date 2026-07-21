import api from './api';

export interface CasePayload {
  title: string;
  description: string;
  statuteOffense?: string;
  incidentDate: string;
  sensitivity?: string;
}

export interface CaseUpdatePayload {
  title?: string;
  description?: string;
  statuteOffense?: string;
  incidentDate?: string;
  status?: string;
  sensitivity?: string;
  assignedInvestigator?: string;
}

export const caseService = {
  create: async (payload: CasePayload) => {
    const { data } = await api.post('/cases', payload);
    return data;
  },

  getAll: async () => {
    const { data } = await api.get('/cases');
    return data;
  },

  getById: async (id: string) => {
    const { data } = await api.get(`/cases/${id}`);
    return data;
  },

  getByCaseNumber: async (caseNumber: string) => {
    const { data } = await api.get(`/cases/number/${caseNumber}`);
    return data;
  },

  update: async (id: string, payload: CaseUpdatePayload) => {
    const { data } = await api.put(`/cases/${id}`, payload);
    return data;
  },

  delete: async (id: string) => {
    const { data } = await api.delete(`/cases/${id}`);
    return data;
  },
};