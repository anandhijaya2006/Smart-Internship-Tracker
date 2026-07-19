import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Skeleton,
  Alert,
} from '@mui/material';
import {
  Today as TodayIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import internshipService from '../services/internshipService';
import DashboardCards from '../components/DashboardCards';
import ChartSection from '../components/ChartSection';
import InternshipTimeline from '../components/InternshipTimeline';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentInternships, setRecentInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, [user?.userId]);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, internshipsRes] = await Promise.all([
        internshipService.getDashboard(user.userId),
        internshipService.getByStudentId(user.userId),
      ]);
      setStats(statsRes.data);
      const sorted = (internshipsRes.data || [])
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);
      setRecentInternships(sorted);
    } catch (err) {
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box>
        <Skeleton variant="text" width={300} height={50} sx={{ mb: 2 }} />
        <Grid container spacing={2.5}>
          {[...Array(6)].map((_, i) => (
            <Grid item xs={12} sm={6} md={4} lg={2} key={i}>
              <Skeleton variant="rounded" height={120} />
            </Grid>
          ))}
        </Grid>
      </Box>
    );
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Welcome back, {user?.fullName?.split(' ')[0]}! 👋
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <TodayIcon fontSize="small" />
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </Typography>
        </Box>
        <Box
          sx={{
            display: { xs: 'none', md: 'flex' },
            alignItems: 'center',
            gap: 1,
            bgcolor: 'primary.main',
            color: 'white',
            px: 2,
            py: 1,
            borderRadius: 2,
          }}
        >
          <TrendingUpIcon />
          <Typography variant="body2" fontWeight={600}>
            {stats?.totalApplications || 0} Total Applications
          </Typography>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
          {error}
        </Alert>
      )}

      {/* Dashboard Cards */}
      <Box sx={{ mb: 3 }}>
        <DashboardCards stats={stats} />
      </Box>

      {/* Charts */}
      <Box sx={{ mb: 3 }}>
        <ChartSection stats={stats} />
      </Box>

      {/* Recent Activity & Timeline */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Recent Applications
              </Typography>
              {recentInternships.length > 0 ? (
                <InternshipTimeline internships={recentInternships} />
              ) : (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Typography variant="body1" color="text.secondary">
                    No internship applications yet.
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Start by adding your first internship application!
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={5}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Quick Summary
              </Typography>
              {stats ? (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {[
                    { label: 'Total Applications', value: stats.totalApplications, color: '#1565C0' },
                    { label: 'Active Applications', value: stats.activeInternships, color: '#00ACC1' },
                    { label: 'Selection Rate', value: `${stats.selectionRate.toFixed(1)}%`, color: '#2E7D32' },
                    { label: 'Rejected', value: stats.rejectedCount, color: '#D32F2F' },
                  ].map((item) => (
                    <Box
                      key={item.label}
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        p: 1.5,
                        bgcolor: `${item.color}08`,
                        borderRadius: 2,
                      }}
                    >
                      <Typography variant="body2" fontWeight={500}>
                        {item.label}
                      </Typography>
                      <Typography variant="h6" fontWeight={700} color={item.color}>
                        {item.value}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No data available
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
