import { createTheme } from '@mui/material/styles';
import { colors, brandColors } from './colors';

// Red and white theme based on logo colors - Light mode default
export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: colors.primary[600],
      light: colors.primary[500],
      dark: colors.primary[700],
      contrastText: '#ffffff',
    },
    secondary: {
      main: colors.neutral[800],
      light: colors.neutral[700],
      dark: colors.neutral[900],
      contrastText: '#ffffff',
    },
    background: {
      default: '#f8f9fa',
      paper: '#ffffff',
    },
    text: {
      primary: colors.neutral[800],
      secondary: colors.neutral[600],
    },
    error: {
      main: colors.semantic.error,
    },
    warning: {
      main: colors.semantic.warning,
    },
    info: {
      main: colors.semantic.info,
    },
    success: {
      main: colors.semantic.success,
    },
    divider: colors.neutral[200],
  },
  typography: {
    fontFamily: 'var(--font-geist-sans), Arial, sans-serif',
    h1: {
      fontWeight: 700,
      color: colors.neutral[50],
    },
    h2: {
      fontWeight: 600,
      color: colors.neutral[50],
    },
    h3: {
      fontWeight: 600,
      color: colors.neutral[50],
    },
    h4: {
      fontWeight: 600,
      color: colors.neutral[50],
    },
    h5: {
      fontWeight: 600,
      color: colors.neutral[50],
    },
    h6: {
      fontWeight: 600,
      color: colors.neutral[50],
    },
    body1: {
      color: colors.neutral[300],
    },
    body2: {
      color: colors.neutral[400],
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff',
          borderBottom: `1px solid ${colors.neutral[200]}`,
          boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.05)',
          color: colors.neutral[800],
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff',
          border: `1px solid ${colors.neutral[200]}`,
          borderRadius: 12,
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 10px 25px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
            borderColor: colors.primary[600],
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 600,
        },
        contained: {
          backgroundColor: colors.primary[600],
          color: '#ffffff',
          '&:hover': {
            backgroundColor: colors.primary[700],
          },
        },
        outlined: {
          borderColor: colors.primary[600],
          color: colors.primary[600],
          '&:hover': {
            backgroundColor: brandColors.hover.redLight,
            borderColor: colors.primary[700],
          },
        },
        text: {
          color: colors.primary[600],
          '&:hover': {
            backgroundColor: brandColors.hover.redLight,
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: colors.neutral[300],
          '&:hover': {
            backgroundColor: brandColors.hover.redLight,
            color: colors.primary[600],
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: '#ffffff',
            '& fieldset': {
              borderColor: colors.neutral[300],
            },
            '&:hover fieldset': {
              borderColor: colors.primary[600],
            },
            '&.Mui-focused fieldset': {
              borderColor: colors.primary[600],
            },
          },
          '& .MuiInputLabel-root': {
            color: colors.neutral[600],
            '&.Mui-focused': {
              color: colors.primary[600],
            },
          },
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#ffffff',
          borderLeft: `1px solid ${colors.neutral[200]}`,
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          '&:hover': {
            backgroundColor: brandColors.hover.redLight,
          },
          '&.Mui-selected': {
            backgroundColor: `${colors.primary[600]}20`,
            '&:hover': {
              backgroundColor: `${colors.primary[600]}30`,
            },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          backgroundColor: colors.neutral[100],
          color: colors.neutral[800],
          '&:hover': {
            backgroundColor: colors.neutral[200],
          },
        },
        filled: {
          '&.MuiChip-colorPrimary': {
            backgroundColor: colors.primary[600],
            color: '#ffffff',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff',
          backgroundImage: 'none',
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: colors.neutral[200],
        },
      },
    },
  },
});

// Dark theme variant
export const lightTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: colors.primary[600],
      light: colors.primary[500],
      dark: colors.primary[700],
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#ffffff',
      light: colors.neutral[50],
      dark: colors.neutral[200],
      contrastText: colors.neutral[800],
    },
    background: {
      default: colors.background.dark.primary,
      paper: colors.background.dark.secondary,
    },
    text: {
      primary: colors.neutral[50],
      secondary: colors.neutral[300],
    },
    divider: colors.neutral[700],
  },
  typography: {
    fontFamily: 'var(--font-geist-sans), Arial, sans-serif',
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: colors.background.dark.secondary,
          border: `1px solid ${colors.neutral[700]}`,
          borderRadius: 12,
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 10px 25px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
            borderColor: colors.primary[600],
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: colors.background.dark.secondary,
          borderBottom: `1px solid ${colors.neutral[700]}`,
          color: colors.neutral[50],
        },
      },
    },
  },
});