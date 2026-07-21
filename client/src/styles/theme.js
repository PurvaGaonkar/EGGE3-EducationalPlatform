import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#10b981', // Bright Emerald accent
      dark: '#047857', // Medium Emerald
      light: '#34d399',
    },
    secondary: {
      main: '#064e3b', // Deep Emerald
    },
    background: {
      default: '#09090b', // Nearly Black Vercel-like
      paper: 'rgba(15, 23, 42, 0.45)', // Sleek Glassmorphism background
    },
    text: {
      primary: '#f4f4f5',
      secondary: '#a1a1aa',
    },
  },
  typography: {
    fontFamily: '"Inter", "Outfit", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.02em' },
    h2: { fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.01em' },
    h3: { fontSize: '1.5rem', fontWeight: 700 },
    body1: { fontSize: '1rem', lineHeight: 1.6 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          padding: '8px 20px',
          backdropFilter: 'blur(4px)',
          transition: 'all 0.3s ease',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.5)',
        },
      },
    },
  },
});
