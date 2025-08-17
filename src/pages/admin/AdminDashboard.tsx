import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Card, 
  CardContent,
  Grid,
  Button,
  AppBar,
  Toolbar,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip
} from '@mui/material';
import { 
  Dashboard as DashboardIcon,
  Inventory as InventoryIcon,
  PeopleAlt as PeopleIcon,
  AttachMoney as MoneyIcon,
  Upload as UploadIcon,
  Add as AddIcon,
  ListAlt as ListIcon,
  Logout as LogoutIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [stats, setStats] = useState({
    totalProducts: 156,
    totalOrders: 43,
    totalUsers: 28,
    totalRevenue: 25000,
  });

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
    }
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const StatCard = ({ title, value, icon, color }: any) => (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight="bold" color={color}>
              {typeof value === 'number' && title.includes('Revenue') ? `₹${value.toLocaleString()}` : value}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {title}
            </Typography>
          </Box>
          <Box sx={{ color }}>
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" color="secondary">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            📚 Admin Dashboard - {user?.name}
          </Typography>
          <Button color="inherit" onClick={() => navigate('/admin/catalogue')} startIcon={<InventoryIcon />}>
            Manage Catalogue
          </Button>
          <Button color="inherit" onClick={handleLogout} startIcon={<LogoutIcon />}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Welcome Section */}
        <Paper sx={{ p: 3, mb: 4, background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)' }}>
          <Typography variant="h4" sx={{ color: 'white', fontWeight: 'bold' }}>
            Welcome back, {user?.name}! 👋
          </Typography>
          <Typography variant="body1" sx={{ color: 'white', mt: 1 }}>
            Manage your stationery shop efficiently from this dashboard
          </Typography>
        </Paper>

        {/* Statistics Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard 
              title="Total Products" 
              value={stats.totalProducts} 
              icon={<InventoryIcon fontSize="large" />}
              color="#2196f3"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard 
              title="Total Orders" 
              value={stats.totalOrders} 
              icon={<ListIcon fontSize="large" />}
              color="#4caf50"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard 
              title="Total Users" 
              value={stats.totalUsers} 
              icon={<PeopleIcon fontSize="large" />}
              color="#ff9800"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard 
              title="Total Revenue" 
              value={stats.totalRevenue} 
              icon={<MoneyIcon fontSize="large" />}
              color="#9c27b0"
            />
          </Grid>
        </Grid>

        {/* Quick Actions */}
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Quick Actions
                </Typography>
                <List>
                  <ListItem 
                    component="div" 
                    onClick={() => navigate('/admin/catalogue')}
                    sx={{ borderRadius: 1, mb: 1, '&:hover': { bgcolor: '#f5f5f5' }, cursor: 'pointer' }}
                  >
                    <ListItemIcon>
                      <InventoryIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Manage Product Catalogue"
                      secondary="Add, edit, or remove products from your inventory"
                    />
                  </ListItem>
                  
                  <ListItem 
                    component="div"
                    onClick={() => navigate('/admin/catalogue?upload=true')}
                    sx={{ borderRadius: 1, mb: 1, '&:hover': { bgcolor: '#f5f5f5' }, cursor: 'pointer' }}
                  >
                    <ListItemIcon>
                      <UploadIcon color="success" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Upload Excel File"
                      secondary="Bulk upload products using Excel spreadsheet"
                    />
                  </ListItem>
                  
                  <ListItem 
                    component="div"
                    sx={{ borderRadius: 1, mb: 1, '&:hover': { bgcolor: '#f5f5f5' }, cursor: 'pointer' }}
                  >
                    <ListItemIcon>
                      <ListIcon color="warning" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="View Orders & Quotations"
                      secondary="Manage customer orders and quotation requests"
                    />
                    <Chip label="Coming Soon" size="small" />
                  </ListItem>
                  
                  <ListItem 
                    component="div"
                    sx={{ borderRadius: 1, '&:hover': { bgcolor: '#f5f5f5' }, cursor: 'pointer' }}
                  >
                    <ListItemIcon>
                      <DashboardIcon color="info" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Analytics & Reports"
                      secondary="View detailed sales reports and analytics"
                    />
                    <Chip label="Coming Soon" size="small" />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Recent Activity
                </Typography>
                <List dense>
                  <ListItem>
                    <ListItemText 
                      primary="New product added"
                      secondary="A4 Paper Pack - 2 hours ago"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText 
                      primary="Order received"
                      secondary="Order #1234 - 4 hours ago"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText 
                      primary="New user registered"
                      secondary="john@example.com - 6 hours ago"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText 
                      primary="Excel upload completed"
                      secondary="50 products updated - 1 day ago"
                    />
                  </ListItem>
                </List>
              </CardContent>
            </Card>

            <Card sx={{ mt: 2 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom color="warning.main">
                  Low Stock Alert
                </Typography>
                <List dense>
                  <ListItem>
                    <ListItemText 
                      primary="Blue Ballpoint Pens"
                      secondary="Only 5 left in stock"
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemText 
                      primary="A4 Notebooks"
                      secondary="Only 8 left in stock"
                    />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default AdminDashboard;
