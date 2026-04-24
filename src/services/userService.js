import api from './api';

export const userService = {
  getUsers: async () => (await api.get('/users')).data.data,
  getDashboardSummary: async () => (await api.get('/users/dashboard/summary')).data.data,
  updateUser: async (id, payload) => (await api.put(`/users/${id}`, payload)).data,
  deleteUser: async (id) => (await api.delete(`/users/${id}`)).data.message,
};
