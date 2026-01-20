import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Paper,
  Stack,
  Divider,
} from '@mui/material';
import {
  CheckCircle as CheckCircleIcon,
  Close as CloseIcon,
  Info as InfoIcon,
} from '@mui/icons-material';

interface WelcomeModalProps {
  open: boolean;
  onClose: () => void;
}

const WelcomeModal: React.FC<WelcomeModalProps> = ({ open, onClose }) => {
  const features = [
    { name: 'Claims Management', description: 'View, search, and manage insurance claims' },
    { name: 'Create Claims', description: 'Submit new insurance claims with validation' },
    { name: 'Advanced Filtering', description: 'Filter claims by status with live counts' },
    { name: 'Smart Sorting', description: 'Sort by date, amount, holder, or status' },
    { name: 'Policy Lookup', description: 'Auto-fill holder information from policy numbers' },
    { name: 'Date Validation', description: 'Incident dates validated within 6-month window' },
    { name: 'Real-time Search', description: 'Search across claim ID, holder, and policy number' },
    { name: 'Responsive Design', description: 'Optimized for desktop, tablet, and mobile' },
  ];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
        },
      }}
    >
      <DialogTitle>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h4" component="h1" fontWeight="bold">
            🎉 Welcome to Claims Manager
          </Typography>
          <Button
            onClick={onClose}
            sx={{ 
              color: 'white',
              minWidth: 'auto',
              p: 1,
            }}
          >
            <CloseIcon />
          </Button>
        </Box>
      </DialogTitle>

      <DialogContent>
        <Paper 
          sx={{ 
            p: 3, 
            mt: 2, 
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            color: 'text.primary',
            backdropFilter: 'blur(10px)',
          }}
        >
          <Typography variant="h6" gutterBottom color="primary" fontWeight="bold">
            <InfoIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
            Admin Access Granted
          </Typography>
          
          <Typography variant="body1" paragraph>
            You have admin privileges and can access all features of the Claims Management System. 
            This comprehensive platform allows you to efficiently manage insurance claims with 
            advanced filtering, sorting, and validation capabilities.
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Typography variant="h6" gutterBottom color="primary" fontWeight="bold">
            ✨ Key Features Available:
          </Typography>

          <Stack spacing={2} sx={{ mt: 2 }}>
            {features.map((feature, index) => (
              <Box key={index} display="flex" alignItems="flex-start" gap={2}>
                <CheckCircleIcon 
                  color="success" 
                  sx={{ 
                    mt: 0.5, 
                    flexShrink: 0,
                    fontSize: '1.2rem'
                  }} 
                />
                <Box>
                  <Typography variant="subtitle1" fontWeight="bold" color="primary">
                    {feature.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Stack>

          <Divider sx={{ my: 3 }} />

          <Box 
            sx={{ 
              backgroundColor: 'primary.light', 
              p: 2, 
              borderRadius: 1,
              color: 'primary.contrastText'
            }}
          >
            <Typography variant="body2" fontWeight="bold">
              💡 Pro Tip: Use the search and filter controls at the top of the claims list 
              to quickly find specific claims. The system supports real-time filtering by 
              status and advanced sorting options for optimal workflow efficiency.
            </Typography>
          </Box>
        </Paper>
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 1 }}>
        <Button
          onClick={onClose}
          variant="contained"
          size="large"
          sx={{
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            color: 'white',
            fontWeight: 'bold',
            px: 4,
            py: 1.5,
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.3)',
            },
          }}
        >
          Get Started
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default WelcomeModal;
