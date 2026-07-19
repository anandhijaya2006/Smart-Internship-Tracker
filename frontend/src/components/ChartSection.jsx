import React from 'react';
import { Grid, Card, CardContent, Typography, Box } from '@mui/material';
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, AreaChart, Area,
} from 'recharts';

const COLORS = {
  Applied: '#FF9800',
  Shortlisted: '#7B1FA2',
  Interview: '#00ACC1',
  Selected: '#2E7D32',
  Rejected: '#D32F2F',
};

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const ChartSection = ({ stats }) => {
  const pieData = stats?.statusWiseDistribution
    ? Object.entries(stats.statusWiseDistribution).map(([name, value]) => ({ name, value }))
    : [];

  const typeData = stats?.typeWiseDistribution
    ? Object.entries(stats.typeWiseDistribution).map(([name, value]) => ({ name, value }))
    : [];

  const barData = pieData.length > 0 ? pieData : [];
  const total = pieData.reduce((sum, item) => sum + item.value, 0);

  return (
    <Grid container spacing={3}>
      {/* Status Distribution Pie Chart */}
      <Grid item xs={12} md={6}>
        <Card sx={{ height: '100%' }}>
          <CardContent>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Application Status Distribution
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 280 }}>
              {pieData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={renderCustomizedLabel}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[entry.name] || '#8884d8'} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`${value} (${((value/total)*100).toFixed(1)}%)`, 'Count']} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No data available yet
                </Typography>
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* Bar Chart - Status Comparison */}
      <Grid item xs={12} md={6}>
        <Card sx={{ height: '100%' }}>
          <CardContent>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Applications by Status
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 280 }}>
              {barData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData} margin={{ top: 10, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="value" name="Count" radius={[8, 8, 0, 0]}>
                      {barData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[entry.name] || '#8884d8'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No data available yet
                </Typography>
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* Internship Type Distribution */}
      {typeData.length > 0 && (
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Internship Type Distribution
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 280 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={typeData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1565C0" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#1565C0" stopOpacity={0.1} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Area type="monotone" dataKey="value" stroke="#1565C0" fillOpacity={1} fill="url(#colorUv)" />
                  </AreaChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      )}

      {/* Selection Rate */}
      <Grid item xs={12} md={6}>
        <Card sx={{ height: '100%' }}>
          <CardContent>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Performance Metrics
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 2 }}>
              {[
                { label: 'Selection Rate', value: stats?.selectionRate || 0, color: '#2E7D32', max: 100 },
                { label: 'Active Applications', value: stats?.activeInternships || 0, color: '#1565C0', max: stats?.totalApplications || 1 },
              ].map((metric) => (
                <Box key={metric.label}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                    <Typography variant="body2" fontWeight={500}>{metric.label}</Typography>
                    <Typography variant="body2" fontWeight={700}>
                      {metric.label === 'Selection Rate' ? metric.value.toFixed(1) + '%' : metric.value}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      width: '100%',
                      height: 10,
                      bgcolor: '#f0f0f0',
                      borderRadius: 5,
                      overflow: 'hidden',
                    }}
                  >
                    <Box
                      sx={{
                        width: `${Math.min((metric.value / metric.max) * 100, 100)}%`,
                        height: '100%',
                        bgcolor: metric.color,
                        borderRadius: 5,
                        transition: 'width 1s ease-in-out',
                      }}
                    />
                  </Box>
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default ChartSection;
