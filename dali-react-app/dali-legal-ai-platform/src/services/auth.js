import api from './api';

export const authService = {
  async login(username, password) {
    const formData = new FormData();
    formData.append('username', username);
    formData.append('password', password);
    
    const response = await api.post('/login', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  },

  async signup(userData) {
    const response = await api.post('/signup', userData);
    return response.data;
  },

  async logout() {
    const response = await api.get('/logout');
    return response.data;
  },

  async getCurrentUser() {
    const response = await api.get('/api/user/profile');
    return response.data;
  }
};
