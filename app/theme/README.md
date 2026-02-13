# Theme System Documentation

This directory contains the complete theming system for the News 24*7 website, designed around the red and white logo colors.

## Files Overview

### `colors.ts`
- **Purpose**: Centralized color palette based on the red and white logo
- **Key Features**:
  - Primary red color scale (50-900)
  - Neutral color scale for backgrounds and text
  - Semantic colors for success, warning, error, info
  - Brand-specific color combinations
  - Helper functions for color manipulation

### `theme.ts`
- **Purpose**: MUI theme configuration using the color palette
- **Key Features**:
  - Dark theme (default) with red and white accents
  - Light theme variant
  - Component-specific styling overrides
  - Typography configuration using Geist font family

### `ThemeProvider.tsx`
- **Purpose**: React context provider for theme management
- **Key Features**:
  - Theme switching between dark and light modes
  - Local storage persistence
  - Global CSS baseline integration

## Color Palette

### Primary Colors (Red - from logo)
- `colors.primary[600]` - Main red (#dc2626)
- `colors.primary[500]` - Light red (#ef4444)
- `colors.primary[700]` - Dark red (#b91c1c)

### Neutral Colors (Grays and whites)
- `colors.neutral[50]` - Almost white (#f8fafc)
- `colors.neutral[800]` - Very dark gray (#1e293b)
- `colors.neutral[900]` - Almost black (#0f172a)

## Usage Examples

### Using Theme Colors in Components
```tsx
import { useTheme } from '@mui/material/styles';

const MyComponent = () => {
  const theme = useTheme();
  
  return (
    <Box sx={{ 
      backgroundColor: theme.palette.primary.main,
      color: theme.palette.primary.contrastText 
    }}>
      Content
    </Box>
  );
};
```

### Using Color Constants
```tsx
import { colors, brandColors } from '../theme/colors';

const MyComponent = () => (
  <Box sx={{ 
    backgroundColor: colors.primary[600],
    '&:hover': {
      backgroundColor: brandColors.hover.red
    }
  }}>
    Content
  </Box>
);
```

### Theme Switching
```tsx
import { useThemeMode } from '../theme/ThemeProvider';

const ThemeToggle = () => {
  const { mode, toggleTheme } = useThemeMode();
  
  return (
    <Button onClick={toggleTheme}>
      Switch to {mode === 'dark' ? 'light' : 'dark'} mode
    </Button>
  );
};
```

## Customization Guide

### Updating Brand Colors
1. Modify the color values in `colors.ts`
2. Update `brandColors` object for specific combinations
3. The theme will automatically use the new colors

### Adding New Color Variants
```tsx
// In colors.ts
export const colors = {
  // ... existing colors
  accent: {
    main: '#your-color',
    light: '#lighter-variant',
    dark: '#darker-variant',
  }
};

// In theme.ts
palette: {
  // ... existing palette
  tertiary: {
    main: colors.accent.main,
    // ...
  }
}
```

### Component Styling Overrides
Add new component overrides in the `components` section of `theme.ts`:

```tsx
components: {
  // ... existing components
  MuiNewComponent: {
    styleOverrides: {
      root: {
        backgroundColor: colors.primary[600],
        // ... other styles
      },
    },
  },
}
```

## Best Practices

1. **Use theme colors**: Always use `theme.palette.*` or `colors.*` instead of hardcoded hex values
2. **Consistent spacing**: Use MUI's spacing system (`theme.spacing()`)
3. **Responsive design**: Utilize MUI's breakpoint system
4. **Accessibility**: Ensure proper contrast ratios between text and background colors
5. **Performance**: Theme switching is optimized with localStorage persistence

## Component Integration

All major components are already integrated with the theme system:
- ✅ Navbar - Uses primary colors and theme switching
- ✅ Footer - Consistent with theme colors
- ✅ NewsCardGenerator - Cards with hover effects and proper theming
- ✅ Layout - Theme provider wrapper

## Future Enhancements

- Add more color variants if needed
- Implement custom component variants
- Add animation/transition configurations
- Extend typography scale if required