'use client';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: { 
      main: '#1976d2' 
    },
    secondary: { 
      main: '#dc004e' 
    },
  },
  // Adding components for your "Box as Grid" preference
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
        },
      },
    },
  },
});

export default theme;