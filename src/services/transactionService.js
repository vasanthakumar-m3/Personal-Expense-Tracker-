import api from './api';

export const transactionService = {
  getAll: async () => {
    const res = await api.get('/transactions');
    return res.data;
  },

  getById: async (id) => {
    const res = await api.get(`/transactions/${id}`);
    return res.data;
  },

  create: async (transaction) => {
    const res = await api.post('/transactions', transaction);
    return res.data;
  },

  update: async (id, transaction) => {
    const res = await api.put(`/transactions/${id}`, transaction);
    return res.data;
  },

  delete: async (id) => {
    await api.delete(`/transactions/${id}`);
  },

  getByCategory: async (categoryId) => {
    const res = await api.get(`/transactions/category/${categoryId}`);
    return res.data;
  },

  getDashboard: async () => {
    const res = await api.get('/transactions/dashboard');
    return res.data;
  },

  getCategories: async () => {
    const res = await api.get('/categories');
    return res.data;
  },
};

export default transactionService;
