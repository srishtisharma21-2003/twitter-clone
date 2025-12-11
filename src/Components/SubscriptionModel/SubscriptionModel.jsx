import React, { useState } from 'react';
import {
  Modal,
  Typography,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  Card,
  CardContent,
  IconButton,
  Box,
  Divider,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import VerifiedIcon from '@mui/icons-material/Verified';
import CheckIcon from '@mui/icons-material/Check';
import { useSelector } from 'react-redux';

const SubscriptionModel = ({ open, handleClose }) => {
  const themeMode = useSelector((state) => state.theme.mode);
  const [plan, setPlan] = useState('monthly');

  const features = [
    'Protected message documentation and video',
    'New app commands use as many Twitter features',
    'Add local and black mail input Twitter',
    'Free keyword videos with 1000 new uploads',
    'All the settings like Amazon, including full Twitter',
  ];

  const plans = {
    monthly: { price: '$4.99', description: 'per month' },
    annually: { price: '$49.99', description: 'per year (save 16%)' },
  };

  const getStyles = () => ({
    modalContainer: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: 400,
      backgroundColor: themeMode === 'dark' ? '#000' : '#fff',
      color: themeMode === 'dark' ? '#fff' : '#000',
      borderRadius: '16px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      padding: '24px',
      outline: 'none',
      border: themeMode === 'dark' ? '1px solid #333' : '1px solid #e1e8ed',
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginBottom: '16px',
    },
    priceContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      marginBottom: '24px',
    },
    featureItem: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '8px',
      marginBottom: '12px',
    },
    subscribeButton: {
      padding: '12px',
      borderRadius: '30px',
      backgroundColor: '#1d9bf0',
      fontWeight: 'bold',
      textTransform: 'none',
      color: '#fff',
      '&:hover': {
        backgroundColor: '#1a8cd8',
      }
    }
  });

  const styles = getStyles();

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={styles.modalContainer}>
        <IconButton 
          onClick={handleClose} 
          sx={{ position: 'absolute', right: '8px', top: '8px', color: themeMode === 'dark' ? '#fff' : '#000' }}
        >
          <CloseIcon />
        </IconButton>
        
        <Box sx={styles.header}>
          <VerifiedIcon sx={{ color: '#1d9bf0', fontSize: 32 }} />
          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>Get Verified</Typography>
        </Box>
        
        {/* Anomaly and Price */}
        <Box sx={styles.priceContainer}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>Anomaly</Typography>
            <Typography variant="body2" sx={{ color: themeMode === 'dark' ? '#657786' : '#536471' }}>
              50% 12%
            </Typography>
          </Box>
          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
            {plans[plan].price}
            <Typography variant="caption" sx={{ color: themeMode === 'dark' ? '#657786' : '#536471', marginLeft: '4px' }}>
              {plans[plan].description}
            </Typography>
          </Typography>
        </Box>
        
        <Divider sx={{ marginBottom: '20px', backgroundColor: themeMode === 'dark' ? '#333' : '#e1e8ed' }} />
        
        {/* Monthly/Annually Toggle */}
        <RadioGroup 
          value={plan} 
          onChange={(e) => setPlan(e.target.value)} 
          sx={{ marginBottom: '24px' }}
        >
          <FormControlLabel 
            value="monthly" 
            control={<Radio />} 
            label="Monthly" 
            sx={{ color: themeMode === 'dark' ? '#fff' : '#000' }}
          />
          <FormControlLabel 
            value="annually" 
            control={<Radio />} 
            label="Annually" 
            sx={{ color: themeMode === 'dark' ? '#fff' : '#000' }}
          />
        </RadioGroup>
        
        {/* Features List */}
        <Card sx={{ 
          marginBottom: '24px', 
          border: themeMode === 'dark' ? '1px solid #333' : '1px solid #e1e8ed', 
          borderRadius: '12px',
          backgroundColor: themeMode === 'dark' ? '#000' : '#fff'
        }}>
          <CardContent>
            {features.map((feature, index) => (
              <Box key={index} sx={styles.featureItem}>
                <CheckIcon sx={{ color: '#1d9bf0', marginTop: '2px', fontSize: '18px' }} />
                <Typography variant="body2" sx={{ color: themeMode === 'dark' ? '#fff' : '#000' }}>
                  {feature}
                </Typography>
              </Box>
            ))}
          </CardContent>
        </Card>
        
        <Button
          variant="contained"
          fullWidth
          sx={styles.subscribeButton}
        >
          Subscribe
        </Button>
      </Box>
    </Modal>
  );
};

export default SubscriptionModel;