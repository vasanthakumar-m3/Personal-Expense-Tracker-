import api from './api';

export const reportService = {
  getMonthly: async (year, month) => {
    const res = await api.get('/reports/monthly', { params: { year, month } });
    return res.data;
  },

  getByCategory: async () => {
    const res = await api.get('/reports/category');
    return res.data;
  },

  getYearly: async (year) => {
    const res = await api.get('/reports/yearly', { params: { year } });
    return res.data;
  },
};

export default reportService;
