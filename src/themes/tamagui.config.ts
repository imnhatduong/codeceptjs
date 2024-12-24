import { createTamagui } from 'tamagui';
import { fonts } from './font';
import { darkTheme } from './darkTheme';
import { tokens } from './metrics';

export const themes = {
  ...darkTheme,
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

type Conf = typeof config;

declare module 'tamagui' {
  interface TamaguiCustomConfig extends Conf {
    themes: {
      dark: typeof themes.dark;
      light: typeof themes.light;
    };
  }

  interface TypeOverride {
    groupNames(): 'button';
  }
}
