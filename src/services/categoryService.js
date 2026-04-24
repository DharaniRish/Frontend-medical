import api from './api';

export const categoryService = {
  getCategories: async () => (await api.get('/categories')).data.data,
  createCategory: async (payload) => (await api.post('/categories', payload)).data.data,
  updateCategory: async (id, payload) => (await api.put(`/categories/${id}`, payload)).data.data,
  deleteCategory: async (id) => (await api.delete(`/categories/${id}`)).data.message,
};
