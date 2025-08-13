import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Avatar,
  LinearProgress,
  IconButton,
  Tooltip
} from '@mui/material';
import {
  TrendingUp,
  People,
  Assignment,
  AttachMoney,
  CalendarToday,
  Notifications,
  Refresh,
  Add,
  Visibility
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

const Dashboard = () => {
  const { user } = useAuth();

  // Mock data for charts
  const monthlyData = [
    { month: 'Jan', policies: 12, premium: 150000, commission: 15000 },
    { month: 'Feb', policies: 15, premium: 180000, commission: 18000 },
    { month: 'Mar', policies: 18, premium: 220000, commission: 22000 },
    { month: 'Apr', policies: 14, premium: 170000, commission: 17000 },
    { month: 'May', policies: 20, premium: 250000, commission: 25000 },
    { month: 'Jun', policies: 22, premium: 280000, commission: 28000 },
  ];

  const policyTypeData = [
    { name: 'Term Life', value: 35, color: '#1976d2' },
    { name: 'Endowment', value: 25, color: '#42a5f5' },
    { name: 'Money Back', value: 20, color: '#90caf9' },
    { name: 'ULIP', value: 15, color: '#e3f2fd' },
    { name: 'Child Plan', value: 5, color: '#f3e5f5' },
  ];

  const recentPolicies = [
    { id: 1, customer: 'Rajesh Kumar', type: 'Term Life', amount: 500000, status: 'Active' },
    { id: 2, customer: 'Priya Sharma', type: 'Endowment', amount: 300000, status: 'Active' },
    { id: 3, customer: 'Amit Patel', type: 'Money Back', amount: 750000, status: 'Pending' },
    { id: 4, customer: 'Neha Singh', type: 'ULIP', amount: 400000, status: 'Active' },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'success';
      case 'Pending': return 'warning';
      case 'Lapsed': return 'error';
      default: return 'default';
    }
  };

  const StatCard = ({ title, value, icon, color, subtitle, trend }) => (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box>
            <Typography color="text.secondary" gutterBottom variant="body2">
              {title}
            </Typography>
            <Typography variant="h4" component="div" color={color}>
              {value}
            </Typography>
            {subtitle && (
              <Typography variant="body2" color="text.secondary">
                {subtitle}
              </Typography>
            )}
            {trend && (
              <Box display="flex" alignItems="center" mt={1}>
                <TrendingUp sx={{ color: 'success.main', fontSize: 16, mr: 0.5 }} />
                <Typography variant="body2" color="success.main">
                  {trend}
                </Typography>
              </Box>
            )}
          </Box>
          <Avatar sx={{ bgcolor: `${color}.light`, width: 56, height: 56 }}>
            {icon}
          </Avatar>
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" gutterBottom>
            Welcome back, {user?.firstName}!
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Here's what's happening with your business today
          </Typography>
        </Box>
        <Box>
          <Button
            variant="contained"
            startIcon={<Add />}
            sx={{ mr: 1 }}
          >
            New Policy
          </Button>
          <IconButton>
            <Notifications />
          </IconButton>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Policies"
            value={user?.totalPolicies || 0}
            icon={<Assignment />}
            color="primary"
            subtitle="Active policies"
            trend="+12% this month"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Premium"
            value={`₹${(user?.totalPremium || 0).toLocaleString()}`}
            icon={<AttachMoney />}
            color="success"
            subtitle="Annual premium collected"
            trend="+8% this month"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Commission"
            value={`₹${(user?.totalCommission || 0).toLocaleString()}`}
            icon={<TrendingUp />}
            color="warning"
            subtitle="Earned this year"
            trend="+15% this month"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Monthly Target"
            value={`${user?.monthlyAchievement || 0}/${user?.monthlyTarget || 100}%`}
            icon={<People />}
            color="info"
            subtitle="Target achievement"
          />
        </Grid>
      </Grid>

      {/* Charts Section */}
      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6">Monthly Performance</Typography>
                <IconButton size="small">
                  <Refresh />
                </IconButton>
              </Box>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <RechartsTooltip />
                  <Line type="monotone" dataKey="policies" stroke="#1976d2" strokeWidth={2} />
                  <Line type="monotone" dataKey="premium" stroke="#4caf50" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Policy Distribution</Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={policyTypeData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {policyTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Recent Policies & Quick Actions */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6">Recent Policies</Typography>
                <Button size="small" color="primary">
                  View All
                </Button>
              </Box>
              {recentPolicies.map((policy) => (
                <Box
                  key={policy.id}
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  py={1}
                  borderBottom="1px solid #f0f0f0"
                >
                  <Box>
                    <Typography variant="body1" fontWeight={500}>
                      {policy.customer}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {policy.type} • ₹{policy.amount.toLocaleString()}
                    </Typography>
                  </Box>
                  <Box display="flex" alignItems="center">
                    <Chip
                      label={policy.status}
                      color={getStatusColor(policy.status)}
                      size="small"
                      sx={{ mr: 1 }}
                    />
                    <Tooltip title="View Details">
                      <IconButton size="small">
                        <Visibility />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Quick Actions</Typography>
              <Box display="flex" flexDirection="column" gap={2}>
                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<Add />}
                >
                  Add New Customer
                </Button>
                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<Assignment />}
                >
                  Create Policy
                </Button>
                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<CalendarToday />}
                >
                  Schedule Follow-up
                </Button>
                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<AttachMoney />}
                >
                  Process Payment
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
