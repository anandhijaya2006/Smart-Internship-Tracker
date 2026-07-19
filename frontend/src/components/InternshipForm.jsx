import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
  MenuItem,
  Typography,
} from '@mui/material';

const statuses = ['Applied', 'Shortlisted', 'Interview', 'Selected', 'Rejected'];
const types = ['Remote', 'Hybrid', 'Offline'];
const interviewModes = ['Online', 'Offline'];

const initialFormState = {
  companyName: '',
  internshipRole: '',
  domain: '',
  location: '',
  internshipType: 'Remote',
  appliedDate: new Date().toISOString().split('T')[0],
  deadlineDate: '',
  status: 'Applied',
  duration: '',
  stipend: '',
  currency: 'USD',
  notes: '',
  contactEmail: '',
  applicationLink: '',
  interviewDate: '',
  interviewMode: 'Online',
  interviewNotes: '',
  offerReceived: false,
  offerDate: '',
  offerDetails: '',
};

const InternshipForm = ({ open, onClose, onSubmit, internship, studentId, studentName }) => {
  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => {
    if (internship) {
      setFormData({
        companyName: internship.companyName || '',
        internshipRole: internship.internshipRole || '',
        domain: internship.domain || '',
        location: internship.location || '',
        internshipType: internship.internshipType || 'Remote',
        appliedDate: internship.appliedDate || new Date().toISOString().split('T')[0],
        deadlineDate: internship.deadlineDate || '',
        status: internship.status || 'Applied',
        duration: internship.duration || '',
        stipend: internship.stipend || '',
        currency: internship.currency || 'USD',
        notes: internship.notes || '',
        contactEmail: internship.contactEmail || '',
        applicationLink: internship.applicationLink || '',
        interviewDate: internship.interviewDate || '',
        interviewMode: internship.interviewMode || 'Online',
        interviewNotes: internship.interviewNotes || '',
        offerReceived: internship.offerReceived || false,
        offerDate: internship.offerDate || '',
        offerDetails: internship.offerDetails || '',
      });
    } else {
      setFormData(initialFormState);
    }
  }, [internship, open]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      ...formData,
      studentId,
      studentName,
      stipend: formData.stipend ? parseFloat(formData.stipend) : null,
    };
    // Remove empty strings for date fields
    if (!data.deadlineDate) delete data.deadlineDate;
    if (!data.interviewDate) delete data.interviewDate;
    if (!data.offerDate) delete data.offerDate;
    
    onSubmit(data);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Typography variant="h6" fontWeight={700}>
          {internship ? 'Update Internship' : 'Add New Internship'}
        </Typography>
      </DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent dividers>
          <Grid container spacing={2.5}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Company Name"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Internship Role"
                name="internshipRole"
                value={formData.internshipRole}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Domain"
                name="domain"
                value={formData.domain}
                onChange={handleChange}
                placeholder="e.g., Web Development, Data Science"
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Location"
                name="location"
                value={formData.location}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                select
                label="Internship Type"
                name="internshipType"
                value={formData.internshipType}
                onChange={handleChange}
              >
                {types.map((type) => (
                  <MenuItem key={type} value={type}>{type}</MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                select
                label="Status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                {statuses.map((status) => (
                  <MenuItem key={status} value={status}>{status}</MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Applied Date"
                name="appliedDate"
                type="date"
                value={formData.appliedDate}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Deadline Date"
                name="deadlineDate"
                type="date"
                value={formData.deadlineDate}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Duration"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                placeholder="e.g., 3 months"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Stipend"
                name="stipend"
                type="number"
                value={formData.stipend}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                select
                label="Currency"
                name="currency"
                value={formData.currency}
                onChange={handleChange}
              >
                {['USD', 'EUR', 'GBP', 'INR', 'CAD', 'AUD'].map((c) => (
                  <MenuItem key={c} value={c}>{c}</MenuItem>
                ))}
              </TextField>
            </Grid>

            {/* Interview Section */}
            <Grid item xs={12}>
              <Typography variant="subtitle2" fontWeight={600} color="primary.main" gutterBottom>
                Interview Details
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Interview Date"
                name="interviewDate"
                type="date"
                value={formData.interviewDate}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                select
                label="Interview Mode"
                name="interviewMode"
                value={formData.interviewMode}
                onChange={handleChange}
              >
                {interviewModes.map((mode) => (
                  <MenuItem key={mode} value={mode}>{mode}</MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Interview Notes"
                name="interviewNotes"
                value={formData.interviewNotes}
                onChange={handleChange}
                multiline
                rows={2}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                multiline
                rows={2}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Contact Email"
                name="contactEmail"
                type="email"
                value={formData.contactEmail}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Application Link"
                name="applicationLink"
                value={formData.applicationLink}
                onChange={handleChange}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 2.5, gap: 1 }}>
          <Button onClick={onClose} variant="outlined" color="inherit">
            Cancel
          </Button>
          <Button type="submit" variant="contained">
            {internship ? 'Update' : 'Add Internship'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default InternshipForm;
