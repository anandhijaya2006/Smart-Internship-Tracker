import React from 'react';
import { Grid, Card, CardContent, Typography, Box, Avatar } from '@mui/material';
import {
  BusinessCenter as TotalIcon,
  Send as AppliedIcon,
  HowToReg as ShortlistedIcon,
  AssignmentTurnedIn as SelectedIcon,
  Cancel as RejectedIcon,
  TrendingUp as RateIcon,
} from '@mui/icons-material';

const cardsConfig = [
  { label: 'Total Applications', key: 'totalApplications', icon: <TotalIcon />, color: '#1565C0' },
  { label: 'Applied', key: 'appliedCount', icon: <AppliedIcon />, color: '#FF9800' },
  { label: 'Shortlisted', key: 'shortlistedCount', icon: <ShortlistedIcon />, color: '#7B1FA2' },
  { label: 'Interview', key: 'interviewCount', icon: <ShortlistedIcon />, color: '#00ACC1' },
  { label: 'Selected', key: 'selectedCount', icon: <SelectedIcon />, color: '#2E7D32' },
  { label: 'Rejected', key: 'rejectedCount', icon: <RejectedIcon />, color: '#D32F2F' },
];

const DashboardCards = ({ stats }) => {
  return (
    <Grid container spacing={2.5}>
      {cardsConfig.map((card) => {
        const value = stats?.[card.key] ?? 0;
        const isRate = card.key === 'selectionRate';

        return (
          <Grid item xs={12} sm={6} md={4} lg={2} key={card.key}>
            <Card
              sx={{
                height: '100%',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                  transition: 'all 0.3s ease',
                },
              }}
            >
              <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                  <Avatar
                    sx={{
                      bgcolor: `${card.color}15`,
                      color: card.color,
                      width: 40,
                      height: 40,
                    }}
                  >
                    {card.icon}
                  </Avatar>
                </Box>
                <Typography variant="h4" fontWeight={700} sx={{ mb: 0.5 }}>
                  {isRate ? value.toFixed(1) + '%' : value}
                </Typography>
                <Typography variant="caption" color="text.secondary" fontWeight={500}>
                  {card.label}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
};

export default DashboardCards;
