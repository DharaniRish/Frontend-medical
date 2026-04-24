import api from './api';

export const productService = {
  getProducts: async (params) => (await api.get('/products', { params })).data.data,
  getProductById: async (id) => (await api.get(`/products/${id}`)).data.data,
  createProduct: async (payload) => (await api.post('/products', payload)).data.data,
  updateProduct: async (id, payload) => (await api.put(`/products/${id}`, payload)).data.data,
  deleteProduct: async (id) => (await api.delete(`/products/${id}`)).data.message,
};
