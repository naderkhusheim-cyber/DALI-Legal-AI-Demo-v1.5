import api from './api';

export const chatService = {
  async sendMessage(message, conversationId = null) {
    const response = await api.post('/api/chat', {
      message,
      conversation_id: conversationId
    });
    return response.data;
  },

  async getConversations() {
    const response = await api.get('/api/conversations');
    return response.data;
  },

  async getConversationMessages(conversationId) {
    const response = await api.get(`/api/conversations/${conversationId}/messages`);
    return response.data;
  },

  async createConversation(title, conversationType = 'legal_research') {
    const response = await api.post('/api/conversations', {
      title,
      conversation_type: conversationType
    });
    return response.data;
  },

  async updateConversationTitle(conversationId, newTitle) {
    const response = await api.put(`/api/conversations/${conversationId}`, {
      title: newTitle
    });
    return response.data;
  }
};
