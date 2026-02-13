// Theme color configuration based on red and white logo
// Easy to modify for future brand updates

export const colors = {
  // Primary red colors (from logo)
  primary: {
    50: '#fef2f2',   // Very light red
    100: '#fee2e2',  // Light red
    200: '#fecaca',  // Lighter red
    300: '#fca5a5',  // Light red
    400: '#f87171',  // Medium light red
    500: '#ef4444',  // Medium red
    600: '#dc2626',  // Main red (primary)
    700: '#b91c1c',  // Dark red
    800: '#991b1b',  // Darker red
    900: '#7f1d1d',  // Very dark red
  },

  // Neutral colors (whites, grays, blacks)
  neutral: {
    50: '#f8fafc',   // Almost white
    100: '#f1f5f9',  // Very light gray
    200: '#e2e8f0',  // Light gray
    300: '#cbd5e1',  // Medium light gray
    400: '#94a3b8',  // Medium gray
    500: '#64748b',  // Gray
    600: '#475569',  // Medium dark gray
    700: '#334155',  // Dark gray
    800: '#1e293b',  // Very dark gray
    900: '#0f172a',  // Almost black
  },

  // Semantic colors
  semantic: {
    success: '#10b981',  // Emerald-500
    warning: '#f59e0b',  // Amber-500
    error: '#ef4444',    // Red-500 (matches primary)
    info: '#3b82f6',     // Blue-500
  },

  // Background variations
  background: {
    light: {
      primary: '#ffffff',
      secondary: '#f8fafc',
      tertiary: '#f1f5f9',
    },
    dark: {
      primary: '#0f172a',
      secondary: '#1e293b',
      tertiary: '#334155',
    },
  },
} as const;

// Helper function to get color with opacity
export const withOpacity = (color: string, opacity: number) => {
  return `${color}${Math.round(opacity * 255).toString(16).padStart(2, '0')}`;
};

// Brand-specific color combinations
export const brandColors = {
  // Logo-inspired combinations
  logoRed: colors.primary[600],
  logoWhite: '#ffffff',
  
  // Accent combinations
  redOnWhite: {
    background: '#ffffff',
    text: colors.primary[600],
  },
  whiteOnRed: {
    background: colors.primary[600],
    text: '#ffffff',
  },
  
  // Hover states
  hover: {
    red: colors.primary[700],
    redLight: withOpacity(colors.primary[600], 0.1),
  },
} as const;