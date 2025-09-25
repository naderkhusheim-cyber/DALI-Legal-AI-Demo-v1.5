import api from './api';

export const knowledgeBaseService = {
  async connectDatabase(connectionData) {
    const response = await api.post('/api/knowledge-base/connect', connectionData);
    return response.data;
  },

  async getConnectionStatus() {
    const response = await api.get('/api/knowledge-base/connection-status');
    return response.data;
  },

  async getDatabaseSchema() {
    const response = await api.get('/api/knowledge-base/schema');
    return response.data;
  },

  async getTables() {
    const response = await api.get('/api/knowledge-base/tables');
    return response.data;
  },

  async getTableSample(tableName, limit = 10) {
    const response = await api.get(`/api/knowledge-base/table/${tableName}/sample?limit=${limit}`);
    return response.data;
  },

  async generateSQL(naturalLanguageQuery) {
    const response = await api.post('/api/knowledge-base/generate-sql', {
      natural_language: naturalLanguageQuery
    });
    return response.data;
  },

  async executeQuery(sqlQuery, naturalLanguageQuery) {
    const response = await api.post('/api/knowledge-base/execute-query', {
      query: sqlQuery,
      natural_language: naturalLanguageQuery
    });
    return response.data;
  },

  async generateChart(sqlQuery, naturalLanguageQuery) {
    const response = await api.post('/api/knowledge-base/generate-chart', {
      query: sqlQuery,
      natural_language: naturalLanguageQuery
    });
    return response.data;
  },

  async naturalLanguageQuery(query) {
    const response = await api.post('/api/knowledge-base/natural-language-query', {
      natural_language: query
    });
    return response.data;
  },

  async getSampleQueries() {
    const response = await api.get('/api/knowledge-base/sample-queries');
    return response.data;
  }
};
