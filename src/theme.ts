export const colors = {
  navy: '#0A2540',
  navyMid: '#123A5C',
  navyLight: '#1E5280',
  red: '#B91C3C',
  redSoft: '#E11D48',
  green: '#15803D',
  greenSoft: '#22C55E',
  sky: '#38BDF8',
  skyMuted: '#E0F2FE',
  bg: '#EEF2F6',
  bgElevated: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceMuted: '#F1F5F9',
  text: '#0F172A',
  textSecondary: '#334155',
  textOnDark: '#FFFFFF',
  textMuted: '#64748B',
  border: '#E2E8F0',
  borderLight: '#F1F5F9',
  primary: '#0A2540',
  primaryMuted: '#E8EEF4',
  accent: '#B91C3C',
  accentMuted: '#FCE8EC',
  success: '#15803D',
  successBg: '#ECFDF3',
  danger: '#B91C3C',
  dangerBg: '#FEF2F2',
  warning: '#B45309',
  warningBg: '#FFFBEB',
  overlay: 'rgba(10, 37, 64, 0.06)',
  gold: '#CA8A04',
};

export const gradients = {
  header: ['#0A2540', '#123A5C', '#1A4D73'] as const,
  headerAccent: ['#0A2540', '#1E3A5F'] as const,
  cardShine: ['#FFFFFF', '#F8FAFC'] as const,
  cta: ['#123A5C', '#0A2540'] as const,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  xxl: 32,
  pill: 999,
};

export const shadow = {
  card: {
    shadowColor: '#0A2540',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 6,
  },
  soft: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  fab: {
    shadowColor: '#0A2540',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
};

export const typography = {
  display: { fontSize: 32, fontWeight: '800' as const, letterSpacing: -0.8 },
  hero: { fontSize: 26, fontWeight: '800' as const, letterSpacing: -0.5 },
  title: { fontSize: 20, fontWeight: '700' as const, letterSpacing: -0.3 },
  titleSm: { fontSize: 17, fontWeight: '700' as const },
  subtitle: { fontSize: 15, fontWeight: '500' as const, lineHeight: 22 },
  body: { fontSize: 16, fontWeight: '400' as const, lineHeight: 24 },
  caption: { fontSize: 13, fontWeight: '600' as const, letterSpacing: 0.2 },
  overline: {
    fontSize: 11,
    fontWeight: '700' as const,
    letterSpacing: 1.2,
    textTransform: 'uppercase' as const,
  },
};

export const layout = {
  screenPadding: 20,
  maxContentWidth: 480,
};
