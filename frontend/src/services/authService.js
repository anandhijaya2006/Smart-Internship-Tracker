import api from './api';

const authService = {
  register: (studentData) => api.post('/auth/register', studentData),
  login: (credentials) => api.post('/auth/login', credentials),
  logout: () => api.post('/auth/logout'),
  getProfile: (id) => api.get(`/students/${id}`),
  updateProfile: (id, profileData) => api.put(`/students/${id}/profile`, profileData),
  updateResume: (id, resumeLink) => api.put(`/students/${id}/resume`, { resumeLink }),
};

export default authService;
