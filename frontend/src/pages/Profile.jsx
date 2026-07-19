import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Button,
  Chip,
  Avatar,
  Divider,
  Alert,
  Skeleton,
  IconButton,
  MenuItem,
  InputAdornment,
} from '@mui/material';
import {
  Person as PersonIcon,
  Save as SaveIcon,
  CloudUpload as UploadIcon,
  Link as LinkIcon,
  LinkedIn as LinkedInIcon,
  GitHub as GitHubIcon,
  School as SchoolIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Edit as EditIcon,
} from '@mui/icons-material';
import { LoadingButton } from '@mui/lab';
import { useAuth } from '../context/AuthContext';
import authService from '../services/authService';
import internshipService from '../services/internshipService';

const departments = [
  'Computer Science',
  'Information Technology',
  'Electronics & Communication',
  'Electrical Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Business Administration',
  'Data Science',
  'Artificial Intelligence',
  'Other',
];

const years = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Graduate'];

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [stats, setStats] = useState(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    department: '',
    year: '',
    skills: [],
    resumeLink: '',
    phone: '',
    linkedInUrl: '',
    githubUrl: '',
  });
  const [newSkill, setNewSkill] = useState('');

  useEffect(() => {
    fetchProfile();
  }, [user?.userId]);

  const fetchProfile = async () => {
    try {
      const [profileRes, statsRes] = await Promise.all([
        authService.getProfile(user.userId),
        internshipService.getDashboard(user.userId),
      ]);
      const p = profileRes.data;
      setProfile(p);
      setStats(statsRes.data);
      setFormData({
        fullName: p.fullName || '',
        email: p.email || '',
        department: p.department || '',
        year: p.year || '',
        skills: p.skills || [],
        resumeLink: p.resumeLink || '',
        phone: p.phone || '',
        linkedInUrl: p.linkedInUrl || '',
        githubUrl: p.githubUrl || '',
      });
    } catch (err) {
      setError('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      setFormData({ ...formData, skills: [...formData.skills, newSkill.trim()] });
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setFormData({ ...formData, skills: formData.skills.filter(s => s !== skillToRemove) });
  };

  const handleSave = async () => {
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const res = await authService.updateProfile(user.userId, {
        fullName: formData.fullName,
        department: formData.department,
        year: formData.year,
        skills: formData.skills,
        resumeLink: formData.resumeLink,
        phone: formData.phone,
        linkedInUrl: formData.linkedInUrl,
        githubUrl: formData.githubUrl,
      });
      setProfile(res.data);
      setSuccess('Profile updated successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleResumeUpdate = async () => {
    try {
      await authService.updateResume(user.userId, formData.resumeLink);
      setSuccess('Resume link updated!');
    } catch (err) {
      setError('Failed to update resume');
    }
  };

  const getInitials = (name) => {
    if (!name) return '?';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  if (loading) {
    return (
      <Box>
        <Skeleton variant="text" width={200} height={40} sx={{ mb: 2 }} />
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Skeleton variant="rounded" height={300} />
          </Grid>
          <Grid item xs={12} md={8}>
            <Skeleton variant="rounded" height={400} />
          </Grid>
        </Grid>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        My Profile
      </Typography>

      {success && (
        <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }} onClose={() => setSuccess('')}>
          {success}
        </Alert>
      )}
      {error && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        {/* Profile Card */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent sx={{ textAlign: 'center', p: 3 }}>
              <Avatar
                sx={{
                  width: 100,
                  height: 100,
                  mx: 'auto',
                  mb: 2,
                  bgcolor: 'primary.main',
                  fontSize: '2.5rem',
                  fontWeight: 700,
                }}
              >
                {getInitials(profile?.fullName)}
              </Avatar>
              <Typography variant="h5" fontWeight={700} gutterBottom>
                {profile?.fullName}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {profile?.department} • {profile?.year}
              </Typography>

              <Divider sx={{ my: 2 }} />

              <Box sx={{ textAlign: 'left' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <EmailIcon fontSize="small" color="action" />
                  <Typography variant="body2">{profile?.email}</Typography>
                </Box>
                {profile?.phone && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <PhoneIcon fontSize="small" color="action" />
                    <Typography variant="body2">{profile.phone}</Typography>
                  </Box>
                )}
                {profile?.linkedInUrl && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <LinkedInIcon fontSize="small" color="action" />
                    <Typography variant="body2" noWrap>
                      <a href={profile.linkedInUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
                        LinkedIn Profile
                      </a>
                    </Typography>
                  </Box>
                )}
                {profile?.githubUrl && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <GitHubIcon fontSize="small" color="action" />
                    <Typography variant="body2" noWrap>
                      <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
                        GitHub Profile
                      </a>
                    </Typography>
                  </Box>
                )}
              </Box>

              <Divider sx={{ my: 2 }} />

              {/* Stats */}
              {stats && (
                <Grid container spacing={1}>
                  <Grid item xs={6}>
                    <Typography variant="h6" fontWeight={700} color="primary.main">
                      {stats.totalApplications}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Applications
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="h6" fontWeight={700} color="success.main">
                      {stats.selectedCount}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Selected
                    </Typography>
                  </Grid>
                </Grid>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Edit Profile Form */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <EditIcon /> Edit Profile
              </Typography>

              <Grid container spacing={2.5} sx={{ mt: 1 }}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Email"
                    value={formData.email}
                    disabled
                    helperText="Email cannot be changed"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    select
                    label="Department"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                  >
                    {departments.map((dept) => (
                      <MenuItem key={dept} value={dept}>{dept}</MenuItem>
                    ))}
                  </TextField>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    select
                    label="Year"
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                  >
                    {years.map((year) => (
                      <MenuItem key={year} value={year}>{year}</MenuItem>
                    ))}
                  </TextField>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    InputProps={{
                      startAdornment: <InputAdornment position="start"><PhoneIcon fontSize="small" /></InputAdornment>,
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="LinkedIn URL"
                    name="linkedInUrl"
                    value={formData.linkedInUrl}
                    onChange={handleChange}
                    InputProps={{
                      startAdornment: <InputAdornment position="start"><LinkedInIcon fontSize="small" /></InputAdornment>,
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="GitHub URL"
                    name="githubUrl"
                    value={formData.githubUrl}
                    onChange={handleChange}
                    InputProps={{
                      startAdornment: <InputAdornment position="start"><GitHubIcon fontSize="small" /></InputAdornment>,
                    }}
                  />
                </Grid>

                {/* Skills */}
                <Grid item xs={12}>
                  <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                    Skills
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                    <TextField
                      size="small"
                      placeholder="Add a skill"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                    />
                    <Button variant="outlined" size="small" onClick={handleAddSkill}>
                      Add
                    </Button>
                  </Box>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                    {formData.skills?.map((skill) => (
                      <Chip
                        key={skill}
                        label={skill}
                        onDelete={() => handleRemoveSkill(skill)}
                        color="primary"
                        variant="outlined"
                        size="small"
                      />
                    ))}
                  </Box>
                </Grid>

                {/* Resume */}
                <Grid item xs={12}>
                  <Divider sx={{ my: 1 }} />
                  <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                    Resume / CV
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Resume Link (Google Drive, Dropbox, etc.)"
                      name="resumeLink"
                      value={formData.resumeLink}
                      onChange={handleChange}
                      InputProps={{
                        startAdornment: <InputAdornment position="start"><LinkIcon fontSize="small" /></InputAdornment>,
                      }}
                    />
                    <Button
                      variant="outlined"
                      onClick={handleResumeUpdate}
                      startIcon={<UploadIcon />}
                      sx={{ minWidth: 120 }}
                    >
                      Update
                    </Button>
                  </Box>
                  {formData.resumeLink && (
                    <Button
                      variant="text"
                      size="small"
                      href={formData.resumeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{ mt: 1 }}
                    >
                      View Resume
                    </Button>
                  )}
                </Grid>

                <Grid item xs={12}>
                  <LoadingButton
                    variant="contained"
                    size="large"
                    onClick={handleSave}
                    loading={saving}
                    loadingPosition="start"
                    startIcon={<SaveIcon />}
                    sx={{ mt: 1 }}
                  >
                    Save Changes
                  </LoadingButton>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Profile;
