import { createTheme, responsiveFontSizes } from '@mui/material/styles';

let theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#F8D254', // Golden yellow like Star Wars logo
      light: '#FDF1D1',
      dark: '#C29A00',
    },
    secondary: {
      main: '#8B5CF6', // Plasma Purple
      light: '#A78BFA',
      dark: '#6D28D9',
    },
    background: {
      default: '#0B0E14', // Deep Space Black
      paper: '#161B22', // Dark Gray Paper
    },
    text: {
      primary: '#E0E0E0',
      secondary: '#9CA3AF',
    },
    highlight: {
       main: '#EC4899', // Nebula Pink
    }
  },
  typography: {
    fontFamily: '"Outfit", "Inter", "Roboto", sans-serif',
    h1: {
      fontWeight: 800,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontWeight: 700,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 50,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
});

theme = responsiveFontSizes(theme);

export default theme;
