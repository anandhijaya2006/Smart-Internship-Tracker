import api from './api';

const internshipService = {
  getAll: () => api.get('/internships'),
  getByStudentId: (studentId) => api.get(`/internships/student/${studentId}`),
  getById: (id) => api.get(`/internships/${id}`),
  create: (internshipData) => api.post('/internships', internshipData),
  update: (id, internshipData) => api.put(`/internships/${id}`, internshipData),
  delete: (id) => api.delete(`/internships/${id}`),
  search: (studentId, query) => api.get(`/internships/student/${studentId}/search`, { params: { query } }),
  filter: (studentId, params) => api.get(`/internships/student/${studentId}/filter`, { params }),
  getUpcomingDeadlines: (studentId) => api.get(`/internships/student/${studentId}/deadlines`),
  getStatusDistribution: (studentId) => api.get(`/internships/student/${studentId}/stats`),
  getDashboard: (studentId) => api.get(`/students/${studentId}/dashboard`),
};

export default internshipService;
