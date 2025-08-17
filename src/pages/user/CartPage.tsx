import React from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Card, 
  CardContent,
  Button,
  AppBar,
  Toolbar,
} from '@mui/material';
import { ArrowBack as BackIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static">
        <Toolbar>
          <Button color="inherit" onClick={() => navigate('/user/dashboard')} startIcon={<BackIcon />}>
            Back to Dashboard
          </Button>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, ml: 2 }}>
            Shopping Cart - {user?.name}
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h4" gutterBottom>
              🛒 Shopping Cart
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              Your shopping cart is empty (Feature coming soon!)
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Features coming soon:<br/>
              • Add/remove items from cart<br/>
              • Update quantities<br/>
              • Calculate totals<br/>
              • Proceed to quotation/checkout
            </Typography>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default CartPage;
