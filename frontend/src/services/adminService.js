import api from './api';

const adminService = {
  getDashboardStats: () => api.get('/admin/dashboard'),
  getAllStudents: () => api.get('/admin/students'),
  getAllInternships: () => api.get('/admin/internships'),
  getStudentStats: () => api.get('/admin/stats/students'),
  getInternshipStats: () => api.get('/admin/stats/internships'),
  getDepartmentWiseStudents: () => api.get('/admin/stats/departments'),
  getStatusWiseInternships: () => api.get('/admin/stats/statuses'),
  toggleStudentStatus: (studentId) => api.put(`/admin/students/${studentId}/toggle-status`),
  deleteStudent: (studentId) => api.delete(`/admin/students/${studentId}`),
  generateNotifications: () => api.post('/admin/notifications/generate'),
};

export default adminService;
