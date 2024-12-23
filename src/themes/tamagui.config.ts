import { createTamagui } from 'tamagui';
import { fonts } from './font';
import { dark } from './darkTheme';
import { tokens } from './metrics';

export const themes = {
  dark,
  light: {},
};

export const config = createTamagui({
  defaultFont: 'body',
  defaultTheme: 'dark',
  themes,
  shorthands: {
    bg: 'backgroundColor',
  },
  fonts,
  tokens,
});
