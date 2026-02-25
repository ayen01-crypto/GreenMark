// src/utils/theme.js
export const theme = {
  colors: {
    // Primary greens — earthy, premium, natural
    primary: '#1A5C38',       // Deep forest green
    primaryLight: '#2D8653',  // Vibrant mid-green
    primaryPale: '#E8F5EE',   // Soft green tint

    accent: '#7EC8A4',        // Soft sage accent
    accentGold: '#C8A96E',    // Carbon gold — premium feel
    accentGoldLight: '#F5EDDC',

    // Backgrounds
    bg: '#0D1F16',            // Very dark forest
    bgCard: '#132A1C',        // Card dark
    bgSurface: '#1C3825',     // Surface raised
    bgLight: '#F7FAF8',       // Light mode bg

    // Text
    textPrimary: '#E8F5EE',
    textSecondary: '#8FB89D',
    textMuted: '#4A6B55',
    textDark: '#0D1F16',

    // Status
    success: '#4CAF7D',
    warning: '#E8B84B',
    error: '#E85C4A',
    retired: '#7EC8A4',

    // Chart colors
    chartGreen: '#2D8653',
    chartGold: '#C8A96E',
    chartTeal: '#3AAFA9',

    white: '#FFFFFF',
    black: '#000000',

    // Borders
    border: '#1E3D28',
    borderLight: '#2A5038',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  radius: {
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    full: 9999,
  },
  font: {
    // Using system fonts — in production add custom fonts
    display: 'Georgia',       // Serif for headings — earthy/editorial
    body: 'System',
    mono: 'Courier New',
    sizes: {
      xs: 11,
      sm: 13,
      md: 15,
      lg: 18,
      xl: 22,
      xxl: 28,
      xxxl: 36,
      hero: 48,
    },
    weights: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      heavy: '800',
    },
  },
  shadow: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 4,
      elevation: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.25,
      shadowRadius: 12,
      elevation: 6,
    },
    lg: {
      shadowColor: '#1A5C38',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.3,
      shadowRadius: 20,
      elevation: 10,
    },
    glow: {
      shadowColor: '#2D8653',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.6,
      shadowRadius: 16,
      elevation: 8,
    },
  },
};

export default theme;
