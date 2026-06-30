import api from './api';

export const budgetService = {
  getAll: async () => {
    const res = await api.get('/budgets');
    return res.data;
  },

  create: async (budget) => {
    const res = await api.post('/budgets', budget);
    return res.data;
  },

  update: async (id, budget) => {
    const res = await api.put(`/budgets/${id}`, budget);
    return res.data;
  },
};

export default budgetService;
