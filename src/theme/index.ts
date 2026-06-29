import { StyleSheet } from 'react-native';

export const colors = {
  bgPrimary: '#0D0D0D',
  bgSurface: '#1A1A1A',
  bgElevated: '#252525',
  textPrimary: '#F5F5F5',
  textSecondary: '#888888',
  accent: '#6CDFC6',
  accentWarm: '#FFB86C',
  danger: '#FF5555',
  success: '#50FA7B',
  gradeColors: [
    '#6CDFC6', // V0 - mint
    '#50FA7B', // V1 - green
    '#FFB86C', // V2 - amber
    '#FF9580', // V3 - coral
    '#FF6B6B', // V4 - red
    '#C792EA', // V5 - purple
    '#82AAFF', // V6 - blue
    '#89DDFF', // V7 - sky
    '#F78C6C', // V8 - orange
    '#FF5370', // V9 - pink
    '#546E7A', // V10 - blue grey
    '#B2CCD6', // V11 - light grey
    '#F07178', // V12 - salmon
    '#C3E88D', // V13 - lime
    '#FFCB6B', // V14 - gold
    '#BB80B3', // V15 - mauve
    '#D9F5FF', // V16 - ice
    '#FFFFFF', // V17 - white
  ],
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

export const typography = {
  gradeValue: {
    fontSize: 64,
    fontWeight: 'bold' as const,
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: '600' as const,
  },
  body: {
    fontSize: 17,
    fontWeight: '400' as const,
  },
  caption: {
    fontSize: 13,
    fontWeight: '400' as const,
  },
};

export const radius = {
  card: 12,
  button: 8,
  pill: 20,
};

export const touchTarget = {
  minimum: 44,
};

export const sharedStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
  },
  surface: {
    backgroundColor: colors.bgSurface,
    borderRadius: radius.card,
    padding: spacing.lg,
  },
  textPrimary: {
    color: colors.textPrimary,
  },
  textSecondary: {
    color: colors.textSecondary,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
