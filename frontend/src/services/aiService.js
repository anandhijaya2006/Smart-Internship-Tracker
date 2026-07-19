import api from './api';

const aiService = {
  getRecommendations: (data) => api.post('/ai/recommendations', data),
  getAllSkills: () => api.get('/ai/skills'),
};

export default aiService;
