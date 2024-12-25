import { createTokens } from 'tamagui';
import { colors } from './colors';

export const spacing = {
  px: 1,
  '0': 0,
  '0.5': 2,
  '1': 4,
  '1.5': 6,
  '2': 8,
  '2.5': 10,
  '3': 12,
  '3.5': 14,
  '4': 16,
  '4.5': 18,
  '5': 20,
  '5.5': 22,
  '6': 24,
  '6.5': 26,
  '7': 28,
  '7.5': 30,
  '8': 32,
  '7.75': 31,
  '9': 36,
  '10': 40,
  '11': 44,
  '12': 48,
  '13': 52,
  '15': 60,
  '16': 64,
  '20': 80,
  '22': 88,
  '24': 96,
  '30': 120,
  '32': 128,
  '40': 160,
  '48': 192,
  '56': 224,
  '64': 256,
  '72': 288,
  '80': 320,
  '96': 384,
} as const;

export const space = {
  ...spacing,
  true: 4,
};

export const size = {
  ...spacing,
  '1/2': '50%',
  full: '100%',
  true: 24,
} as const;

export const radius = {
  ...space,
  none: 0,
  xs: 2,
  sm: 4,
  md: 6,
  lg: 8,
  xl: 12,
  true: 5,
  '2xl': 16,
  '3xl': 24,
  '4xl': 26,
  full: 9999,
  circle: '50%',
} as const;

export const zIndex = {
  0: 0,
  1: 100,
  2: 200,
  3: 300,
  4: 400,
  5: 500,
} as const;

export const tokens = createTokens({
  space,
  color: colors,
  size,
  radius,
  zIndex,
});
