 import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#0070D1' }, // sony blue
    secondary: { main: '#00A2E8' },
    background: { default: '#f4f8ff' },
  },
  typography: { fontFamily: 'Inter, Roboto, Arial' },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 10, textTransform: 'none' }
      }
    }
  }
});

export default theme;

