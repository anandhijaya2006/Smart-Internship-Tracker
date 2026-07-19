import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  TextField,
  Grid,
  MenuItem,
  InputAdornment,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Skeleton,
  Alert,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Add as AddIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  Refresh as RefreshIcon,
  Clear as ClearIcon,
  ViewTimeline as TimelineIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import internshipService from '../services/internshipService';
import InternshipTable from '../components/InternshipTable';
import InternshipForm from '../components/InternshipForm';
import InternshipTimeline from '../components/InternshipTimeline';

const statuses = ['', 'Applied', 'Shortlisted', 'Interview', 'Selected', 'Rejected'];
const types = ['', 'Remote', 'Hybrid', 'Offline'];

const Internships = () => {
  const { user } = useAuth();
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [timelineOpen, setTimelineOpen] = useState(false);
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [viewInternship, setViewInternship] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // Search and filter
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterType, setFilterType] = useState('');

  useEffect(() => {
    fetchInternships();
  }, []);

  const fetchInternships = async () => {
    try {
      const res = await internshipService.getByStudentId(user.userId);
      setInternships(res.data || []);
    } catch (err) {
      setError('Failed to load internships');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (data) => {
    try {
      await internshipService.create(data);
      setFormOpen(false);
      fetchInternships();
    } catch (err) {
      setError('Failed to create internship');
    }
  };

  const handleUpdate = async (data) => {
    try {
      await internshipService.update(selectedInternship.id, data);
      setFormOpen(false);
      setSelectedInternship(null);
      fetchInternships();
    } catch (err) {
      setError('Failed to update internship');
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      await internshipService.delete(deleteId);
      setDeleteDialogOpen(false);
      setDeleteId(null);
      fetchInternships();
    } catch (err) {
      setError('Failed to delete internship');
    }
  };

  const handleEdit = (internship) => {
    setSelectedInternship(internship);
    setFormOpen(true);
  };

  const handleView = (internship) => {
    setViewInternship(internship);
    setTimelineOpen(true);
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setDeleteDialogOpen(true);
  };

  // Filter internships
  const filteredInternships = internships.filter((internship) => {
    const matchSearch = !searchQuery ||
      internship.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      internship.internshipRole.toLowerCase().includes(searchQuery.toLowerCase()) ||
      internship.domain.toLowerCase().includes(searchQuery.toLowerCase());

    const matchStatus = !filterStatus || internship.status === filterStatus;
    const matchType = !filterType || internship.internshipType === filterType;

    return matchSearch && matchStatus && matchType;
  });

  if (loading) {
    return (
      <Box>
        <Skeleton variant="text" width={200} height={40} sx={{ mb: 2 }} />
        <Skeleton variant="rounded" height={400} />
      </Box>
    );
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          Internships
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => {
            setSelectedInternship(null);
            setFormOpen(true);
          }}
          sx={{ borderRadius: 2 }}
        >
          Add Internship
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {/* Search & Filter Bar */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ pb: '16px !important' }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search by company, role, or domain..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                size="small"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon color="action" />
                    </InputAdornment>
                  ),
                  endAdornment: searchQuery && (
                    <InputAdornment position="end">
                      <IconButton size="small" onClick={() => setSearchQuery('')}>
                        <ClearIcon fontSize="small" />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={6} md={2}>
              <TextField
                fullWidth
                select
                label="Status"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                size="small"
              >
                {statuses.map((s) => (
                  <MenuItem key={s} value={s}>{s || 'All Status'}</MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={6} md={2}>
              <TextField
                fullWidth
                select
                label="Type"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                size="small"
              >
                {types.map((t) => (
                  <MenuItem key={t} value={t}>{t || 'All Types'}</MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Tooltip title="Reset filters">
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<RefreshIcon />}
                    onClick={() => {
                      setSearchQuery('');
                      setFilterStatus('');
                      setFilterType('');
                    }}
                  >
                    Reset
                  </Button>
                </Tooltip>
                <Chip
                  label={`${filteredInternships.length} of ${internships.length} applications`}
                  color="primary"
                  variant="outlined"
                  sx={{ fontWeight: 500 }}
                />
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Table */}
      <InternshipTable
        internships={filteredInternships}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onView={handleView}
      />

      {/* Add/Edit Form Dialog */}
      <InternshipForm
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setSelectedInternship(null);
        }}
        onSubmit={selectedInternship ? handleUpdate : handleCreate}
        internship={selectedInternship}
        studentId={user.userId}
        studentName={user.fullName}
      />

      {/* Timeline View Dialog */}
      <Dialog
        open={timelineOpen}
        onClose={() => setTimelineOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" fontWeight={700}>
              Application Timeline
            </Typography>
            <IconButton onClick={() => setTimelineOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          {viewInternship && <InternshipTimeline internships={[viewInternship]} />}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete this internship application? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2, gap: 1 }}>
          <Button onClick={() => setDeleteDialogOpen(false)} variant="outlined" color="inherit">
            Cancel
          </Button>
          <Button onClick={handleDeleteConfirm} variant="contained" color="error">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Internships;
