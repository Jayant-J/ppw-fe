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

const QuotationPage: React.FC = () => {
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
            Quotations - {user?.name}
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h4" gutterBottom>
              📄 Quotation System
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              Request and manage quotations (Feature coming soon!)
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Features coming soon:<br/>
              • Request quotations for cart items<br/>
              • View quotation history<br/>
              • Add custom notes for bulk orders<br/>
              • Automatic pricing with discounts
            </Typography>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default QuotationPage;
