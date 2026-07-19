import React from 'react';
import { Box, Typography, Chip, Avatar } from '@mui/material';
import {
  Timeline, TimelineItem, TimelineSeparator, TimelineConnector,
  TimelineContent, TimelineDot, TimelineOppositeContent,
} from '@mui/lab';
import {
  Send as AppliedIcon,
  HowToReg as ShortlistedIcon,
  RecordVoiceOver as InterviewIcon,
  AssignmentTurnedIn as SelectedIcon,
  Cancel as RejectedIcon,
} from '@mui/icons-material';

const statusConfig = {
  Applied: { icon: <AppliedIcon />, color: '#FF9800' },
  Shortlisted: { icon: <ShortlistedIcon />, color: '#7B1FA2' },
  Interview: { icon: <InterviewIcon />, color: '#00ACC1' },
  Selected: { icon: <SelectedIcon />, color: '#2E7D32' },
  Rejected: { icon: <RejectedIcon />, color: '#D32F2F' },
};

const getStatusSteps = (currentStatus) => {
  const allStatuses = ['Applied', 'Shortlisted', 'Interview', 'Selected'];
  const currentIndex = allStatuses.indexOf(currentStatus);
  if (currentStatus === 'Rejected') {
    return [...allStatuses.slice(0, allStatuses.indexOf('Interview') + 1), 'Rejected'];
  }
  return allStatuses.slice(0, currentIndex + 1);
};

const InternshipTimeline = ({ internships }) => {
  return (
    <Box>
      {internships.map((internship) => {
        const steps = getStatusSteps(internship.status);
        const config = statusConfig[internship.status] || statusConfig.Applied;

        return (
          <Box
            key={internship.id}
            sx={{
              mb: 2,
              p: 2,
              bgcolor: '#F8FAFC',
              borderRadius: 2,
              border: '1px solid #E2E8F0',
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
              <Box>
                <Typography variant="subtitle2" fontWeight={600}>
                  {internship.internshipRole}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {internship.companyName} • {internship.location || 'Remote'}
                </Typography>
              </Box>
              <Chip
                icon={config.icon}
                label={internship.status}
                size="small"
                sx={{
                  bgcolor: `${config.color}15`,
                  color: config.color,
                  fontWeight: 600,
                  fontSize: '0.75rem',
                }}
              />
            </Box>

            <Timeline position="left" sx={{ p: 0, m: 0 }}>
              {steps.map((status, index) => {
                const stepConfig = statusConfig[status] || statusConfig.Applied;
                const isActive = status === internship.status;
                const isCompleted = steps.indexOf(status) < steps.indexOf(internship.status);

                return (
                  <TimelineItem key={status} sx={{ '&::before': { display: 'none' }, minHeight: 32 }}>
                    <TimelineOppositeContent sx={{ flex: 0, display: 'none' }} />
                    <TimelineSeparator>
                      <TimelineDot
                        sx={{
                          bgcolor: isActive || isCompleted ? stepConfig.color : '#E2E8F0',
                          p: 0.5,
                          m: 0,
                        }}
                      >
                        <Avatar sx={{ width: 20, height: 20, bgcolor: 'transparent', color: isActive || isCompleted ? 'white' : '#94A3B8' }}>
                          {stepConfig.icon}
                        </Avatar>
                      </TimelineDot>
                      {index < steps.length - 1 && (
                        <TimelineConnector
                          sx={{
                            bgcolor: isCompleted ? stepConfig.color : '#E2E8F0',
                            minHeight: 20,
                          }}
                        />
                      )}
                    </TimelineSeparator>
                    <TimelineContent sx={{ py: 0, px: 2 }}>
                      <Typography
                        variant="caption"
                        fontWeight={isActive ? 700 : 500}
                        color={isActive ? stepConfig.color : 'text.secondary'}
                      >
                        {status}
                      </Typography>
                    </TimelineContent>
                  </TimelineItem>
                );
              })}
            </Timeline>
          </Box>
        );
      })}
    </Box>
  );
};

export default InternshipTimeline;
