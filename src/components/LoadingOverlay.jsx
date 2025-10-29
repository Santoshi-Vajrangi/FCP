import React from 'react';
import { Backdrop, CircularProgress } from '@mui/material';
import { useAuth } from '../context/AuthContext';

export default function LoadingOverlay() {
  const { loading } = useAuth();
  return (
    <Backdrop open={Boolean(loading)} sx={{ zIndex: 1300, color: '#0070D1' }}>
      <CircularProgress color="inherit" />
    </Backdrop>
  );
}

 
