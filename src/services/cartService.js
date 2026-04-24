import api from './api';

export const cartService = {
  getCart: async () => (await api.get('/cart')).data.data,
  addItem: async (payload) => (await api.post('/cart/items', payload)).data,
  updateItem: async (productId, payload) => (await api.put(`/cart/items/${productId}`, payload)).data,
  removeItem: async (productId) => (await api.delete(`/cart/items/${productId}`)).data,
  clearCart: async () => (await api.delete('/cart/clear')).data,
};
