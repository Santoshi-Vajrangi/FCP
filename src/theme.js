import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#0070D1' },
    secondary: { main: '#00A2E8' },
    background: { default: '#f4f8ff' },
  },
  typography: { fontFamily: 'Inter, Roboto, Arial' },
  components: {
    MuiButton: { styleOverrides: { root: { textTransform: 'none', borderRadius: 10 } } }
  }
});

export default theme;