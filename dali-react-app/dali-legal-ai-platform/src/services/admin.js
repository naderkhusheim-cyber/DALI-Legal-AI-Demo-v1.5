import api from './api';

export const adminService = {
  async getUsers() {
    const response = await api.get('/admin/api/users');
    return response.data;
  },

  async getUser(userId) {
    const response = await api.get(`/admin/users/${userId}`);
    return response.data;
  },

  async updateUser(userId, userData) {
    const response = await api.put(`/admin/users/${userId}`, userData);
    return response.data;
  },

  async deleteUser(userId) {
    const response = await api.delete(`/admin/users/${userId}`);
    return response.data;
  },

  async getAnalytics() {
    const response = await api.get('/admin/analytics');
    return response.data;
  },

  async getLogs(limit = 100, level = null) {
    const params = { limit };
    if (level) params.level = level;
    
    const response = await api.get('/admin/logs', { params });
    return response.data;
  },

  async getSystemInfo() {
    const response = await api.get('/admin/system');
    return response.data;
  },

  async getHealthCheck() {
    const response = await api.get('/admin/health');
    return response.data;
  }
};
