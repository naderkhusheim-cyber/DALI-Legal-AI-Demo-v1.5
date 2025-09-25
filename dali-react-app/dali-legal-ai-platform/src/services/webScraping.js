import api from './api';

export const webScrapingService = {
  async scrapeWebsite(url, method = 'auto', options = {}) {
    const response = await api.post('/api/web-scraping/scrape', {
      url,
      method,
      options
    });
    return response.data;
  },

  async findDocuments(url, docTypes = ['pdf', 'doc', 'docx', 'txt']) {
    const response = await api.post('/api/web-scraping/find-documents', {
      url,
      doc_types: docTypes
    });
    return response.data;
  },

  async batchScrape(urls, method = 'auto', options = {}) {
    const response = await api.post('/api/web-scraping/batch-scrape', {
      urls,
      method,
      options
    });
    return response.data;
  },

  async legalAnalysis(url, analysisType = 'legal_relevance') {
    const response = await api.post('/api/web-scraping/legal-analysis', {
      url,
      analysis_type: analysisType
    });
    return response.data;
  },

  async getScrapingStatus() {
    const response = await api.get('/api/web-scraping/scraping-status');
    return response.data;
  },

  async getLegalTargets() {
    const response = await api.get('/api/web-scraping/legal-targets');
    return response.data;
  },

  async getSampleScrapingQueries() {
    const response = await api.get('/api/web-scraping/sample-scraping-queries');
    return response.data;
  }
};
