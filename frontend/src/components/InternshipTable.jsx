import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  Tooltip,
  Typography,
  Box,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  Send as AppliedIcon,
  HowToReg as ShortlistedIcon,
  RecordVoiceOver as InterviewIcon,
  AssignmentTurnedIn as SelectedIcon,
  Cancel as RejectedIcon,
} from '@mui/icons-material';

const statusStyles = {
  Applied: { color: '#FF9800', bgcolor: '#FFF3E0', icon: <AppliedIcon sx={{ fontSize: 16 }} /> },
  Shortlisted: { color: '#7B1FA2', bgcolor: '#F3E5F5', icon: <ShortlistedIcon sx={{ fontSize: 16 }} /> },
  Interview: { color: '#00ACC1', bgcolor: '#E0F7FA', icon: <InterviewIcon sx={{ fontSize: 16 }} /> },
  Selected: { color: '#2E7D32', bgcolor: '#E8F5E9', icon: <SelectedIcon sx={{ fontSize: 16 }} /> },
  Rejected: { color: '#D32F2F', bgcolor: '#FFEBEE', icon: <RejectedIcon sx={{ fontSize: 16 }} /> },
};

const InternshipTable = ({ internships, onEdit, onDelete, onView }) => {
  if (!internships || internships.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 6 }}>
        <Typography variant="h6" color="text.secondary" gutterBottom>
          No internships found
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Click "Add Internship" to get started
        </Typography>
      </Box>
    );
  }

  return (
    <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
      <Table sx={{ minWidth: 650 }}>
        <TableHead>
          <TableRow>
            <TableCell sx={{ fontWeight: 600 }}>Company</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Role</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Domain</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Type</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Applied</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Stipend</TableCell>
            <TableCell sx={{ fontWeight: 600 }} align="center">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {internships.map((internship) => {
            const statusStyle = statusStyles[internship.status] || statusStyles.Applied;
            return (
              <TableRow
                key={internship.id}
                sx={{
                  '&:hover': { bgcolor: '#F8FAFC' },
                  transition: 'background-color 0.2s',
                }}
              >
                <TableCell>
                  <Typography variant="body2" fontWeight={600}>
                    {internship.companyName}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">{internship.internshipRole}</Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">{internship.domain}</Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={internship.internshipType}
                    size="small"
                    variant="outlined"
                    color={internship.internshipType === 'Remote' ? 'success' : internship.internshipType === 'Hybrid' ? 'warning' : 'default'}
                    sx={{ fontWeight: 500 }}
                  />
                </TableCell>
                <TableCell>
                  <Typography variant="body2">
                    {internship.appliedDate ? new Date(internship.appliedDate).toLocaleDateString() : '-'}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    icon={statusStyle.icon}
                    label={internship.status}
                    size="small"
                    sx={{
                      bgcolor: statusStyle.bgcolor,
                      color: statusStyle.color,
                      fontWeight: 600,
                    }}
                  />
                </TableCell>
                <TableCell>
                  <Typography variant="body2">
                    {internship.stipend ? `${internship.currency || '$'}${internship.stipend}` : '-'}
                  </Typography>
                </TableCell>
                <TableCell align="center">
                  <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5 }}>
                    {onView && (
                      <Tooltip title="View Details">
                        <IconButton size="small" onClick={() => onView(internship)} color="primary">
                          <ViewIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    )}
                    {onEdit && (
                      <Tooltip title="Edit">
                        <IconButton size="small" onClick={() => onEdit(internship)} color="primary">
                          <EditIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    )}
                    {onDelete && (
                      <Tooltip title="Delete">
                        <IconButton size="small" onClick={() => onDelete(internship.id)} color="error">
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    )}
                  </Box>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default InternshipTable;
