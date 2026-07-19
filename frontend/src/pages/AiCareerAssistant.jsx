import React, { useState } from 'react';
import internshipService from '../services/internshipService';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Button,
  Chip,
  Alert,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Paper,
  Avatar,
  LinearProgress,
} from '@mui/material';
import {
  SmartToy as AiIcon,
  Lightbulb as LightbulbIcon,
  School as SchoolIcon,
  TrendingUp as TrendingUpIcon,
  MenuBook as RoadmapIcon,
  CheckCircle as CheckIcon,
  RocketLaunch as RocketIcon,
  Psychology as PsychologyIcon,
  Send as SendIcon,
} from '@mui/icons-material';
import aiService from '../services/aiService';
import { useAuth } from '../context/AuthContext';
import authService from '../services/authService';

const AiCareerAssistant = () => {
  const { user } = useAuth();
  const [skills, setSkills] = useState('');
  const [interest, setInterest] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [recommendations, setRecommendations] = useState(null);

  const handleGetRecommendations = async () => {
    if (!skills.trim()) {
      setError('Please enter at least one skill');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Try to get user's internship history for better recommendations
      let internshipHistory = [];
      try {
        const res = await internshipService.getByStudentId(user.userId);
        internshipHistory = (res.data || []).map(i => i.internshipRole);
      } catch (e) {
        // Ignore - optional context
      }

      const skillsArray = skills.split(',').map(s => s.trim()).filter(s => s);

      const response = await aiService.getRecommendations({
        skills: skillsArray,
        interest: interest,
        internshipHistory: internshipHistory,
      });

      setRecommendations(response.data);
    } catch (err) {
      setError('Failed to get recommendations. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Use current user's skills as default
  const useMySkills = async () => {
    try {
      const res = await authService.getProfile(user.userId);
      const userSkills = res.data.skills;
      if (userSkills && userSkills.length > 0) {
        setSkills(userSkills.join(', '));
      }
    } catch (err) {
      // Ignore
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <Avatar sx={{ bgcolor: 'secondary.main', width: 48, height: 48 }}>
          <AiIcon />
        </Avatar>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            AI Career Assistant
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Get personalized career recommendations powered by AI
          </Typography>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        {/* Input Section */}
        <Grid item xs={12} md={5}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <PsychologyIcon color="secondary" />
                Enter Your Details
              </Typography>

              <Box sx={{ mb: 2 }}>
                <TextField
                  fullWidth
                  label="Your Skills"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder="e.g., Java, Python, React, SQL"
                  helperText="Enter skills separated by commas"
                  multiline
                  rows={3}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Area of Interest (Optional)"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  placeholder="e.g., Backend Development, Data Science"
                  sx={{ mb: 2 }}
                />
              </Box>

              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button
                  variant="outlined"
                  onClick={useMySkills}
                  size="small"
                  startIcon={<SchoolIcon />}
                >
                  Use My Skills
                </Button>
                <Button
                  variant="contained"
                  onClick={handleGetRecommendations}
                  loading={loading}
                  loadingPosition="start"
                  startIcon={<SendIcon />}
                  size="large"
                  sx={{ flex: 1 }}
                >
                  Get Recommendations
                </Button>
              </Box>

              <Divider sx={{ my: 3 }} />

              <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                Example Inputs:
              </Typography>
              {[
                'Java, Spring Boot, SQL',
                'Python, Machine Learning, Pandas',
                'React, JavaScript, Node.js',
              ].map((example) => (
                <Chip
                  key={example}
                  label={example}
                  size="small"
                  onClick={() => setSkills(example)}
                  variant="outlined"
                  sx={{ mr: 0.5, mb: 0.5, cursor: 'pointer' }}
                />
              ))}
            </CardContent>
          </Card>
        </Grid>

        {/* Results Section */}
        <Grid item xs={12} md={7}>
          {loading ? (
            <Card>
              <CardContent sx={{ p: 4, textAlign: 'center' }}>
                <LinearProgress sx={{ mb: 2, borderRadius: 1 }} />
                <Typography variant="body1" color="text.secondary">
                  Analyzing your skills and generating recommendations...
                </Typography>
              </CardContent>
            </Card>
          ) : recommendations ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {/* Recommended Domains */}
              <Card>
                <CardContent>
                  <Typography variant="h6" fontWeight={600} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <RocketIcon color="secondary" />
                    Recommended Career Paths
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {recommendations.recommendedDomains?.map((domain) => (
                      <Chip
                        key={domain}
                        label={domain}
                        color="secondary"
                        icon={<LightbulbIcon />}
                        sx={{ fontWeight: 600, fontSize: '0.9rem', py: 2.5 }}
                      />
                    ))}
                  </Box>
                </CardContent>
              </Card>

              {/* Recommended Roles */}
              {recommendations.recommendedRoles?.length > 0 && (
                <Card>
                  <CardContent>
                    <Typography variant="h6" fontWeight={600} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <TrendingUpIcon color="primary" />
                      Recommended Roles
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {recommendations.recommendedRoles.map((role) => (
                        <Chip
                          key={role}
                          label={role}
                          color="primary"
                          variant="outlined"
                          sx={{ fontWeight: 500 }}
                        />
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              )}

              {/* Missing Skills */}
              {recommendations.missingSkills?.length > 0 && (
                <Card>
                  <CardContent>
                    <Typography variant="h6" fontWeight={600} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <SchoolIcon color="warning" />
                      Skills to Improve
                    </Typography>
                    <List dense>
                      {recommendations.missingSkills.map((skill, index) => (
                        <ListItem key={index}>
                          <ListItemIcon sx={{ minWidth: 32 }}>
                            <CheckIcon color="warning" fontSize="small" />
                          </ListItemIcon>
                          <ListItemText primary={skill} />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </Card>
              )}

              {/* Learning Roadmap */}
              {recommendations.learningRoadmap && Object.keys(recommendations.learningRoadmap).length > 0 && (
                <Card>
                  <CardContent>
                    <Typography variant="h6" fontWeight={600} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <RoadmapIcon color="success" />
                      Learning Roadmap
                    </Typography>
                    {Object.entries(recommendations.learningRoadmap).map(([domain, skills]) => (
                      <Box key={domain} sx={{ mb: 1 }}>
                        <Typography variant="subtitle2" fontWeight={600} color="primary.main" gutterBottom>
                          {domain}
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                          {skills.map((skill) => (
                            <Chip
                              key={skill}
                              label={skill}
                              size="small"
                              color="success"
                              variant="outlined"
                            />
                          ))}
                        </Box>
                      </Box>
                    ))}
                  </CardContent>
                </Card>
              )}

              {/* Career Advice */}
              {recommendations.careerAdvice && (
                <Paper
                  sx={{
                    p: 3,
                    bgcolor: 'secondary.light',
                    color: 'white',
                    borderRadius: 2,
                  }}
                >
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
                    <AiIcon sx={{ mt: 0.3 }} />
                    <Box>
                      <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                        AI Career Advice
                      </Typography>
                      <Typography variant="body2">
                        {recommendations.careerAdvice}
                      </Typography>
                    </Box>
                  </Box>
                </Paper>
              )}
            </Box>
          ) : (
            <Card>
              <CardContent sx={{ p: 4, textAlign: 'center' }}>
                <AiIcon sx={{ fontSize: 80, color: 'secondary.light', mb: 2 }} />
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  Ready to Explore Your Career Path?
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Enter your skills and interests to get AI-powered career recommendations,
                  identify skill gaps, and get a personalized learning roadmap.
                </Typography>
              </CardContent>
            </Card>
          )}
        </Grid>
      </Grid>
    </Box>
  );
};

export default AiCareerAssistant;
