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

const CatalogueManagement: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" color="secondary">
        <Toolbar>
          <Button color="inherit" onClick={() => navigate('/admin/dashboard')} startIcon={<BackIcon />}>
            Back to Dashboard
          </Button>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, ml: 2 }}>
            Catalogue Management - {user?.name}
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h4" gutterBottom>
              🚧 Catalogue Management
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              This feature is coming soon! You'll be able to:
            </Typography>
            <Typography variant="body2" color="text.secondary">
              • Add, edit, and delete products<br/>
              • Upload products via Excel file<br/>
              • Manage inventory and stock levels<br/>
              • Set pricing and discounts
            </Typography>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default CatalogueManagement;
