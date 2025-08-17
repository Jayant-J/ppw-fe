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
  TextField,
  Chip,
  CardMedia,
  CardActions
} from '@mui/material';
import { 
  ShoppingCart as CartIcon,
  Search as SearchIcon,
  RequestQuote as QuoteIcon,
  Logout as LogoutIcon,
  Storefront as StoreIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const UserDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredProducts] = useState([
    { id: 1, name: 'Premium A4 Paper', price: 250, image: '📄', discount: 10 },
    { id: 2, name: 'Gel Pen Set', price: 120, image: '✏️', discount: 15 },
    { id: 3, name: 'Office Notebook', price: 85, image: '📓', discount: 5 },
    { id: 4, name: 'Stapler Heavy Duty', price: 180, image: '📎', discount: 0 },
  ]);
  
  const [categories] = useState([
    { id: 1, name: 'Paper & Stationery', icon: '📄', count: 25 },
    { id: 2, name: 'Writing Instruments', icon: '✏️', count: 40 },
    { id: 3, name: 'Notebooks & Diaries', icon: '📓', count: 18 },
    { id: 4, name: 'Art & Craft', icon: '🎨', count: 30 },
    { id: 5, name: 'Office Supplies', icon: '📎', count: 22 },
    { id: 6, name: 'Files & Folders', icon: '📁', count: 15 },
  ]);

  useEffect(() => {
    if (!user || user.role !== 'user') {
      navigate('/');
    }
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/catalogue?search=${searchQuery.trim()}`);
    }
  };

  const ProductCard = ({ product }: any) => (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ textAlign: 'center', p: 2, fontSize: '3rem' }}>
        {product.image}
      </Box>
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" component="h3" gutterBottom>
          {product.name}
        </Typography>
        <Box display="flex" alignItems="center" gap={1}>
          <Typography variant="h6" color="primary" fontWeight="bold">
            ₹{product.price}
          </Typography>
          {product.discount > 0 && (
            <Chip 
              label={`${product.discount}% OFF`} 
              size="small" 
              color="success"
            />
          )}
        </Box>
      </CardContent>
      <CardActions>
        <Button size="small" variant="outlined" fullWidth>
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );

  const CategoryCard = ({ category }: any) => (
    <Card 
      sx={{ 
        cursor: 'pointer',
        transition: 'transform 0.2s',
        '&:hover': { transform: 'scale(1.05)' }
      }}
      onClick={() => navigate(`/catalogue?category=${category.name}`)}
    >
      <CardContent sx={{ textAlign: 'center' }}>
        <Box sx={{ fontSize: '2rem', mb: 1 }}>
          {category.icon}
        </Box>
        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
          {category.name}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {category.count} items
        </Typography>
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            📚 Stationery Shop - Welcome {user?.name}!
          </Typography>
          <Button color="inherit" onClick={() => navigate('/catalogue')} startIcon={<StoreIcon />}>
            Browse All
          </Button>
          <Button color="inherit" onClick={() => navigate('/cart')} startIcon={<CartIcon />}>
            Cart
          </Button>
          <Button color="inherit" onClick={() => navigate('/quotation')} startIcon={<QuoteIcon />}>
            Quotations
          </Button>
          <Button color="inherit" onClick={handleLogout} startIcon={<LogoutIcon />}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Welcome Section */}
        <Paper sx={{ p: 4, mb: 4, background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)' }}>
          <Typography variant="h3" sx={{ color: 'white', fontWeight: 'bold' }}>
            Hello, {user?.name}! 🛒
          </Typography>
          <Typography variant="h6" sx={{ color: 'white', mt: 1, mb: 3 }}>
            Find everything you need for your office and school
          </Typography>
          
          {/* Search Bar */}
          <Box display="flex" gap={2} maxWidth={600}>
            <TextField
              fullWidth
              placeholder="Search for products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              sx={{ 
                bgcolor: 'white', 
                borderRadius: 1,
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { border: 'none' },
                },
              }}
            />
            <Button 
              variant="contained" 
              color="secondary"
              onClick={handleSearch}
              startIcon={<SearchIcon />}
              sx={{ px: 3 }}
            >
              Search
            </Button>
          </Box>
        </Paper>

        {/* Categories */}
        <Box mb={4}>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Shop by Category
          </Typography>
          <Grid container spacing={2}>
            {categories.map((category) => (
              <Grid item xs={12} sm={6} md={4} lg={2} key={category.id}>
                <CategoryCard category={category} />
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Featured Products */}
        <Box mb={4}>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Featured Products
          </Typography>
          <Grid container spacing={3}>
            {featuredProducts.map((product) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Quick Actions */}
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Quick Actions
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="contained"
                size="large"
                startIcon={<StoreIcon />}
                onClick={() => navigate('/catalogue')}
                sx={{ py: 2 }}
              >
                Browse All Products
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="contained"
                color="success"
                size="large"
                startIcon={<CartIcon />}
                onClick={() => navigate('/cart')}
                sx={{ py: 2 }}
              >
                View Cart
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="contained"
                color="warning"
                size="large"
                startIcon={<QuoteIcon />}
                onClick={() => navigate('/quotation')}
                sx={{ py: 2 }}
              >
                Get Quotation
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                size="large"
                onClick={handleLogout}
                sx={{ py: 2 }}
              >
                Logout
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default UserDashboard;
