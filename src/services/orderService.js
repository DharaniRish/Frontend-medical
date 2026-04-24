import api from './api';

export const orderService = {
  createOrder: async (payload) => (await api.post('/orders', payload)).data,
  getMyOrders: async () => (await api.get('/orders/my-orders')).data.data,
  getAllOrders: async () => (await api.get('/orders')).data.data,
  updateOrderStatus: async (id, payload) => (await api.put(`/orders/${id}/status`, payload)).data,
};
