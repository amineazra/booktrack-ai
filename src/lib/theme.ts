export const colors = {
  background: '#0C0B09',
  surface: '#181612',
  surfaceElevated: '#1E1C18',
  secondary: '#232018',
  muted: '#2A2620',
  primary: '#C9A96E',
  primaryMuted: 'rgba(201, 169, 110, 0.15)',
  primaryBorder: 'rgba(201, 169, 110, 0.25)',
  text: '#F0EBE0',
  textSecondary: '#B8B0A0',
  textMuted: '#8A7F6E',
  border: 'rgba(240, 235, 224, 0.07)',
  borderFocus: 'rgba(201, 169, 110, 0.35)',
  destructive: '#c0392b',
  onPrimary: '#0C0B09',
  chartBar: 'rgba(201, 169, 110, 0.25)',
  chartBarActive: '#C9A96E',
  overlay: 'rgba(0, 0, 0, 0.6)',
  tabInactive: '#8A7F6E',
  tabActive: '#C9A96E',
  bookSpine: {
    gold: '#C9A96E',
    blue: '#7EAEC9',
    purple: '#9E7EC9',
    green: '#7EC99E',
    rose: '#C97E7E',
    olive: '#C9C97E',
  },
  bookCover: {
    brown: '#3B2A1A',
    navy: '#1A2A3B',
    dark: '#1A1A2A',
    forest: '#1A2A1A',
    burgundy: '#2A1A1A',
    olive: '#2A2A1A',
  },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  screen: 20,
  section: 40,
} as const;

export const radius = {
  sm: 2,
  md: 8,
  lg: 12,
  xl: 16,
  full: 999,
} as const;

export const typography = {
  fontFamily: {
    serif: 'PlayfairDisplay',
    sans: 'DMSans',
    mono: 'DMMono',
  },
  size: {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 28,
    display: 48,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.45,
    relaxed: 1.6,
  },
  weight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
  letterSpacing: {
    wide: 2,
  },
} as const;

export const sizes = {
  inputHeight: 48,
  searchHeight: 52,
  buttonHeight: 56,
  toggleWidth: 44,
  toggleHeight: 24,
  progressHeight: 4,
  tabBarHeight: 60,
  bookCover: {
    sm: { width: 40, height: 56 },
    md: { width: 56, height: 80 },
    lg: { width: 112, height: 160 },
  },
} as const;

export const shadows = {
  card: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 6,
  },
  subtle: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
} as const;

export const theme = {
  colors,
  spacing,
  radius,
  typography,
  sizes,
  shadows,
} as const;

export type Theme = typeof theme;
