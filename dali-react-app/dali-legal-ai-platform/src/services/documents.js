import api from './api';

export const documentService = {
  async uploadDocument(file, title, documentType) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', title);
    formData.append('document_type', documentType);
    
    const response = await api.post('/upload-document', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  },

  async getDocuments() {
    const response = await api.get('/api/documents');
    return response.data;
  },

  async getDocument(id) {
    const response = await api.get(`/api/documents/${id}`);
    return response.data;
  },

  async deleteDocument(id) {
    const response = await api.delete(`/api/documents/${id}`);
    return response.data;
  },

  async analyzeDocument(documentId, analysisType = 'general') {
    const response = await api.post('/api/analyze-document', {
      document_id: documentId,
      analysis_type: analysisType
    });
    return response.data;
  }
};
