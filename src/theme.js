export const Colors = {
  // Primary palette - deep forest greens
  primary: '#1DB954',
  primaryDark: '#15803D',
  primaryLight: '#4ADE80',
  primaryGlow: 'rgba(29, 185, 84, 0.15)',
  primaryGlowStrong: 'rgba(29, 185, 84, 0.3)',

  // Background layers
  bg: '#060D08',
  bgCard: '#0D1F12',
  bgCardLight: '#122618',
  bgElevated: '#1A3320',
  bgInput: '#0F1C13',

  // Text
  textPrimary: '#F0FFF4',
  textSecondary: '#86EFAC',
  textMuted: '#4B7A5E',
  textDisabled: '#2D4A38',

  // Accent
  gold: '#F59E0B',
  goldLight: '#FCD34D',
  blue: '#38BDF8',
  blueLight: '#7DD3FC',
  red: '#EF4444',
  redLight: '#FCA5A5',

  // Surface
  border: 'rgba(29, 185, 84, 0.15)',
  borderStrong: 'rgba(29, 185, 84, 0.3)',
  overlay: 'rgba(6, 13, 8, 0.85)',

  // Gradients
  gradientGreen: ['#1DB954', '#15803D'],
  gradientDark: ['#0D1F12', '#060D08'],
  gradientCard: ['#122618', '#0D1F12'],
  gradientGlow: ['rgba(29,185,84,0.2)', 'rgba(29,185,84,0)'],
};

export const Typography = {
  // Font families (loaded via expo-google-fonts)
  display: 'Sora_700Bold',
  displaySemiBold: 'Sora_600SemiBold',
  displayMedium: 'Sora_500Medium',
  body: 'PlusJakartaSans_400Regular',
  bodyMedium: 'PlusJakartaSans_500Medium',
  bodySemiBold: 'PlusJakartaSans_600SemiBold',
  bodyBold: 'PlusJakartaSans_700Bold',

  // Sizes
  xs: 11,
  sm: 13,
  base: 15,
  md: 17,
  lg: 20,
  xl: 24,
  xxl: 30,
  xxxl: 38,
  display4xl: 48,
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  full: 999,
};

export const Shadow = {
  glow: {
    shadowColor: '#1DB954',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
};
