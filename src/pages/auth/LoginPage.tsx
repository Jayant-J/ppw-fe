import React, { useState } from 'react';
import { 
  Box, 
  Container, 
  TextField, 
  Button, 
  Typography, 
  Card, 
  CardContent,
  Alert,
  AppBar,
  Toolbar,
  CircularProgress,
  Link
} from '@mui/material';
import { useNavigate, useLocation, Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  
  // Get role from URL params
  const urlParams = new URLSearchParams(location.search);
  const role = (urlParams.get('role') as 'admin' | 'user') || 'user';
  const isAdmin = role === 'admin';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Demo credentials
      const demoCredentials = {
        admin: { email: 'admin@shop.com', password: 'admin123' },
        user: { email: 'user@shop.com', password: 'user123' }
      };
      
      if (email === demoCredentials[role].email && password === demoCredentials[role].password) {
        const userData = {
          id: role === 'admin' ? 1 : 2,
          email,
          role,
          name: role === 'admin' ? 'Admin User' : 'Customer User',
        };
        
        login(userData);
        navigate(role === 'admin' ? '/admin/dashboard' : '/user/dashboard');
      } else {
        setError('Invalid credentials');
      }
    } catch (error) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            📚 Stationery Shop
          </Typography>
          <Button color="inherit" onClick={() => navigate('/')}>
            Home
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm" sx={{ py: 8 }}>
        <Card sx={{ p: 4 }}>
          <CardContent>
            <Box textAlign="center" mb={4}>
              <Typography variant="h4" component="h1" gutterBottom color={isAdmin ? 'secondary' : 'primary'}>
                {isAdmin ? '👨‍💼 Admin Login' : '🛒 Customer Login'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {isAdmin ? 'Access admin dashboard and manage inventory' : 'Sign in to browse products and place orders'}
              </Typography>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                margin="normal"
                required
                disabled={loading}
              />
              
              <TextField
                fullWidth
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                margin="normal"
                required
                disabled={loading}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                sx={{ mt: 3, mb: 2, height: 50 }}
                color={isAdmin ? 'secondary' : 'primary'}
                disabled={loading}
              >
                {loading ? <CircularProgress size={24} /> : 'Sign In'}
              </Button>
            </form>

            {!isAdmin && (
              <Box textAlign="center" mt={2}>
                <Typography variant="body2">
                  Don't have an account?{' '}
                  <Link component={RouterLink} to="/signup" color="primary">
                    Sign up here
                  </Link>
                </Typography>
              </Box>
            )}

            {/* Demo Credentials */}
            <Box mt={3} p={2} sx={{ bgcolor: '#e3f2fd', borderRadius: 1 }}>
              <Typography variant="caption" color="primary" display="block" fontWeight="bold">
                Demo Credentials:
              </Typography>
              <Typography variant="caption" color="primary" display="block">
                Email: {isAdmin ? 'admin@shop.com' : 'user@shop.com'}
              </Typography>
              <Typography variant="caption" color="primary" display="block">
                Password: {isAdmin ? 'admin123' : 'user123'}
              </Typography>
            </Box>

            <Box textAlign="center" mt={3}>
              <Button
                variant="text"
                onClick={() => navigate(`/login?role=${isAdmin ? 'user' : 'admin'}`)}
              >
                Switch to {isAdmin ? 'Customer' : 'Admin'} Login
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default LoginPage;
