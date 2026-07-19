import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Avatar,
  IconButton,
  Button,
  Skeleton,
  Alert,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  People as PeopleIcon,
  BusinessCenter as InternshipIcon,
  TrendingUp as TrendingUpIcon,
  School as SchoolIcon,
  Block as BlockIcon,
  CheckCircle as CheckCircleIcon,
  Delete as DeleteIcon,
  Refresh as RefreshIcon,
  NotificationsActive as NotificationsIcon,
} from '@mui/icons-material';
import adminService from '../services/adminService';
import ChartSection from '../components/ChartSection';

const AdminPanel = () => {
  const [stats, setStats] = useState(null);
  const [students, setStudents] = useState([]);
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [tab, setTab] = useState('overview'); // 'overview', 'students', 'internships'

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, studentsRes, internshipsRes] = await Promise.all([
        adminService.getDashboardStats(),
        adminService.getAllStudents(),
        adminService.getAllInternships(),
      ]);
      setStats(statsRes.data);
      setStudents(studentsRes.data || []);
      setInternships(internshipsRes.data || []);
    } catch (err) {
      setError('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (studentId) => {
    try {
      await adminService.toggleStudentStatus(studentId);
      setSuccess('Student status updated');
      fetchData();
    } catch (err) {
      setError('Failed to update student status');
    }
  };

  const handleDeleteStudent = async () => {
    try {
      await adminService.deleteStudent(selectedStudentId);
      setDeleteDialogOpen(false);
      setSelectedStudentId(null);
      setSuccess('Student deleted successfully');
      fetchData();
    } catch (err) {
      setError('Failed to delete student');
    }
  };

  const handleGenerateNotifications = async () => {
    try {
      await adminService.generateNotifications();
      setSuccess('Notifications generated for all students');
    } catch (err) {
      setError('Failed to generate notifications');
    }
  };

  if (loading) {
    return (
      <Box>
        <Skeleton variant="text" width={200} height={40} sx={{ mb: 2 }} />
        <Grid container spacing={2.5}>
          {[...Array(4)].map((_, i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <Skeleton variant="rounded" height={120} />
            </Grid>
          ))}
        </Grid>
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          Admin Panel
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            startIcon={<NotificationsIcon />}
            onClick={handleGenerateNotifications}
          >
            Generate Notifications
          </Button>
          <Button
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={fetchData}
          >
            Refresh
          </Button>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }} onClose={() => setSuccess('')}>
          {success}
        </Alert>
      )}

      {/* Stats Cards */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        {[
          { label: 'Total Students', value: stats?.totalStudents || 0, icon: <PeopleIcon />, color: '#1565C0' },
          { label: 'Total Applications', value: stats?.totalApplications || 0, icon: <InternshipIcon />, color: '#00ACC1' },
          { label: 'Selected', value: stats?.selectedCount || 0, icon: <CheckCircleIcon />, color: '#2E7D32' },
          { label: 'Selection Rate', value: `${(stats?.selectionRate || 0).toFixed(1)}%`, icon: <TrendingUpIcon />, color: '#7B1FA2' },
        ].map((card) => (
          <Grid item xs={12} sm={6} md={3} key={card.label}>
            <Card sx={{ '&:hover': { transform: 'translateY(-4px)', transition: 'all 0.3s ease', boxShadow: '0 8px 24px rgba(0,0,0,0.12)' } }}>
              <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: `${card.color}15`, color: card.color, width: 48, height: 48 }}>
                  {card.icon}
                </Avatar>
                <Box>
                  <Typography variant="h4" fontWeight={700}>{card.value}</Typography>
                  <Typography variant="caption" color="text.secondary" fontWeight={500}>{card.label}</Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Chart Section */}
      <Box sx={{ mb: 3 }}>
        <ChartSection stats={stats} />
      </Box>

      {/* Students Table */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Students ({students.length})
          </Typography>
          <TableContainer>
            <Table sx={{ minWidth: 650 }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }}>Student</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Department</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Year</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Skills</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 600 }} align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {students.map((student) => (
                  <TableRow key={student.id} sx={{ '&:hover': { bgcolor: '#F8FAFC' } }}>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: '0.8rem' }}>
                          {student.fullName?.split(' ').map(n => n[0]).join('')?.slice(0, 2)}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" fontWeight={600}>{student.fullName}</Typography>
                          <Typography variant="caption" color="text.secondary">{student.email}</Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{student.department}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{student.year}</Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                        {student.skills?.slice(0, 3).map((skill) => (
                          <Chip key={skill} label={skill} size="small" variant="outlined" />
                        ))}
                        {(student.skills?.length || 0) > 3 && (
                          <Chip label={`+${student.skills.length - 3}`} size="small" color="primary" variant="outlined" />
                        )}
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={student.active ? 'Active' : 'Inactive'}
                        color={student.active ? 'success' : 'error'}
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title={student.active ? 'Deactivate' : 'Activate'}>
                        <IconButton
                          size="small"
                          onClick={() => handleToggleStatus(student.id)}
                          color={student.active ? 'warning' : 'success'}
                        >
                          {student.active ? <BlockIcon /> : <CheckCircleIcon />}
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => {
                            setSelectedStudentId(student.id);
                            setDeleteDialogOpen(true);
                          }}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Delete Confirmation */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Delete Student</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to permanently delete this student and all their internship records?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2, gap: 1 }}>
          <Button onClick={() => setDeleteDialogOpen(false)} variant="outlined" color="inherit">Cancel</Button>
          <Button onClick={handleDeleteStudent} variant="contained" color="error">Delete</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminPanel;
