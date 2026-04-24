import api from './api';

export const authService = {
  register: async (payload) => (await api.post('/auth/register', payload)).data.data,
  login: async (payload) => (await api.post('/auth/login', payload)).data.data,
  getProfile: async () => (await api.get('/auth/profile')).data.data,
  updateProfile: async (payload) => (await api.put('/auth/profile', payload)).data.data,
};
