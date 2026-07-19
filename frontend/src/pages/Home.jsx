import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  AppBar,
  Toolbar,
  Avatar,
} from '@mui/material';
import {
  School as SchoolIcon,
  TrackChanges as TrackIcon,
  Psychology as AiIcon,
  Analytics as AnalyticsIcon,
  ArrowForward as ArrowForwardIcon,
  Login as LoginIcon,
  PersonAdd as RegisterIcon,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

const features = [
  {
    icon: <TrackIcon sx={{ fontSize: 40 }} />,
    title: 'Track Applications',
    description: 'Manage all your internship applications in one place with real-time status updates.',
    color: '#1565C0',
  },
  {
    icon: <AiIcon sx={{ fontSize: 40 }} />,
    title: 'AI Career Assistant',
    description: 'Get personalized career recommendations and skill gap analysis powered by AI.',
    color: '#00ACC1',
  },
  {
    icon: <AnalyticsIcon sx={{ fontSize: 40 }} />,
    title: 'Analytics Dashboard',
    description: 'Visualize your application statistics with interactive charts and insights.',
    color: '#2E7D32',
  },
  {
    icon: <SchoolIcon sx={{ fontSize: 40 }} />,
    title: 'Resume Management',
    description: 'Store and manage your resumes, get notified when it\'s time to update.',
    color: '#ED6C02',
  },
];

const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#F4F6F8' }}>
      {/* Navbar */}
      <AppBar position="fixed" sx={{ bgcolor: 'white', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
        <Toolbar>
          <SchoolIcon sx={{ color: 'primary.main', mr: 1 }} />
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              color: 'primary.main',
              flex: 1,
            }}
          >
            Internship Tracker
          </Typography>
          {isAuthenticated ? (
            <Button
              variant="contained"
              onClick={() => navigate('/dashboard')}
              endIcon={<ArrowForwardIcon />}
            >
              Go to Dashboard
            </Button>
          ) : (
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                variant="outlined"
                startIcon={<LoginIcon />}
                onClick={() => navigate('/login')}
              >
                Sign In
              </Button>
              <Button
                variant="contained"
                startIcon={<RegisterIcon />}
                onClick={() => navigate('/register')}
              >
                Get Started
              </Button>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Box
        sx={{
          pt: 12,
          pb: 8,
          background: 'linear-gradient(135deg, #1565C0 0%, #0D47A1 50%, #00ACC1 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={7}>
              <Typography
                variant="h2"
                color="white"
                fontWeight={800}
                gutterBottom
                sx={{ fontSize: { xs: '2rem', md: '3rem' } }}
              >
                Smart Internship Tracker
              </Typography>
              <Typography
                variant="h5"
                color="rgba(255,255,255,0.9)"
                sx={{ mb: 4, fontWeight: 400, fontSize: { xs: '1rem', md: '1.25rem' } }}
              >
                Your all-in-one platform to manage internship applications, track career progress,
                and get AI-powered career recommendations.
              </Typography>
              {!isAuthenticated && (
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button
                    variant="contained"
                    size="large"
                    onClick={() => navigate('/register')}
                    sx={{
                      bgcolor: 'white',
                      color: 'primary.main',
                      '&:hover': { bgcolor: 'grey.100' },
                      px: 4,
                      py: 1.5,
                      fontSize: '1rem',
                    }}
                  >
                    Get Started Free
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => navigate('/login')}
                    sx={{
                      borderColor: 'rgba(255,255,255,0.5)',
                      color: 'white',
                      '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' },
                      px: 4,
                      py: 1.5,
                      fontSize: '1rem',
                    }}
                  >
                    Sign In
                  </Button>
                </Box>
              )}
            </Grid>
            <Grid item xs={12} md={5} sx={{ display: { xs: 'none', md: 'block' } }}>
              <Box
                sx={{
                  bgcolor: 'rgba(255,255,255,0.1)',
                  borderRadius: 4,
                  p: 3,
                  backdropFilter: 'blur(10px)',
                }}
              >
                <Typography variant="h6" color="white" gutterBottom fontWeight={600}>
                  Quick Stats
                </Typography>
                <Grid container spacing={2}>
                  {[
                    { label: 'Applications Tracked', value: '10K+' },
                    { label: 'Active Students', value: '5K+' },
                    { label: 'Companies', value: '500+' },
                    { label: 'Success Rate', value: '85%' },
                  ].map((stat) => (
                    <Grid item xs={6} key={stat.label}>
                      <Box sx={{ textAlign: 'center', py: 1 }}>
                        <Typography variant="h4" color="white" fontWeight={700}>
                          {stat.value}
                        </Typography>
                        <Typography variant="caption" color="rgba(255,255,255,0.8)">
                          {stat.label}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography
          variant="h3"
          textAlign="center"
          fontWeight={700}
          gutterBottom
          sx={{ mb: 2 }}
        >
          Everything You Need
        </Typography>
        <Typography
          variant="h6"
          textAlign="center"
          color="text.secondary"
          sx={{ mb: 6, maxWidth: 600, mx: 'auto' }}
        >
          Powerful tools to help you land your dream internship
        </Typography>

        <Grid container spacing={3}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  height: '100%',
                  textAlign: 'center',
                  p: 2,
                  cursor: 'default',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    transition: 'all 0.3s ease',
                  },
                }}
              >
                <CardContent>
                  <Avatar
                    sx={{
                      bgcolor: `${feature.color}15`,
                      color: feature.color,
                      width: 64,
                      height: 64,
                      mx: 'auto',
                      mb: 2,
                    }}
                  >
                    {feature.icon}
                  </Avatar>
                  <Typography variant="h6" fontWeight={600} gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CTA Section */}
      {!isAuthenticated && (
        <Box sx={{ bgcolor: 'primary.main', py: 6, textAlign: 'center' }}>
          <Container maxWidth="sm">
            <Typography variant="h4" color="white" fontWeight={700} gutterBottom>
              Ready to Start Your Journey?
            </Typography>
            <Typography variant="body1" color="rgba(255,255,255,0.9)" sx={{ mb: 3 }}>
              Join thousands of students who are already tracking their internship applications
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/register')}
              sx={{
                bgcolor: 'white',
                color: 'primary.main',
                '&:hover': { bgcolor: 'grey.100' },
                px: 6,
                py: 1.5,
                fontSize: '1.1rem',
              }}
            >
              Create Free Account
            </Button>
          </Container>
        </Box>
      )}

      {/* Footer */}
      <Box sx={{ bgcolor: '#1A2027', py: 3, textAlign: 'center' }}>
        <Typography variant="body2" color="rgba(255,255,255,0.7)">
          &copy; 2024 Smart Internship Tracker. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default Home;
