import React from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Button, 
  Card, 
  CardContent, 
  Grid,
  AppBar,
  Toolbar 
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  React.useEffect(() => {
    if (user) {
      if (user.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/user/dashboard');
      }
    }
  }, [user, navigate]);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            📚 Stationery Shop
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ py: 8 }}>
        <Box textAlign="center" mb={6}>
          <Typography variant="h2" component="h1" gutterBottom color="primary">
            Welcome to Our Stationery Shop
          </Typography>
          <Typography variant="h5" color="text.secondary" paragraph>
            Your one-stop destination for all office and school supplies
          </Typography>
        </Box>

        <Grid container spacing={4} justifyContent="center">
          <Grid item xs={12} md={6}>
            <Card 
              sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                transition: 'transform 0.2s',
                '&:hover': { transform: 'scale(1.05)' }
              }}
            >
              <CardContent sx={{ flexGrow: 1, textAlign: 'center', p: 4 }}>
                <Typography variant="h4" component="h2" gutterBottom color="secondary">
                  👨‍💼 Admin Login
                </Typography>
                <Typography variant="body1" paragraph>
                  Manage your inventory, upload products via Excel, handle orders and track business performance.
                </Typography>
                <Box mt={3}>
                  <Button
                    variant="contained"
                    color="secondary"
                    size="large"
                    onClick={() => navigate('/login?role=admin')}
                    sx={{ minWidth: 150 }}
                  >
                    Admin Login
                  </Button>
                </Box>
                <Box mt={2}>
                  <Typography variant="caption" color="text.secondary">
                    Demo: admin@shop.com / admin123
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card 
              sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                transition: 'transform 0.2s',
                '&:hover': { transform: 'scale(1.05)' }
              }}
            >
              <CardContent sx={{ flexGrow: 1, textAlign: 'center', p: 4 }}>
                <Typography variant="h4" component="h2" gutterBottom color="primary">
                  🛒 Customer Portal
                </Typography>
                <Typography variant="body1" paragraph>
                  Browse products, add to cart, request quotations, and place orders with multiple payment options.
                </Typography>
                <Box mt={3} display="flex" gap={2} justifyContent="center" flexDirection="column">
                  <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    onClick={() => navigate('/login?role=user')}
                    sx={{ minWidth: 150 }}
                  >
                    Customer Login
                  </Button>
                  <Button
                    variant="outlined"
                    color="primary"
                    size="large"
                    onClick={() => navigate('/signup')}
                    sx={{ minWidth: 150 }}
                  >
                    Create Account
                  </Button>
                </Box>
                <Box mt={2}>
                  <Typography variant="caption" color="text.secondary">
                    Demo: user@shop.com / user123
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Box mt={8} textAlign="center">
          <Typography variant="h6" gutterBottom>
            ✨ Features
          </Typography>
          <Grid container spacing={2} mt={2}>
            <Grid item xs={12} sm={4}>
              <Typography variant="body2" color="text.secondary">
                📊 Admin Dashboard & Analytics
              </Typography>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Typography variant="body2" color="text.secondary">
                📁 Excel Bulk Upload
              </Typography>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Typography variant="body2" color="text.secondary">
                🛍️ Shopping Cart & Quotations
              </Typography>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Typography variant="body2" color="text.secondary">
                💳 Multiple Payment Methods
              </Typography>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Typography variant="body2" color="text.secondary">
                📱 Responsive Design
              </Typography>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Typography variant="body2" color="text.secondary">
                🔒 Secure Authentication
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default HomePage;
