import { createFont } from 'tamagui';
import { spacing } from './metrics';

export const lineHeight = {
  extraTiny: 16,
  tiny: 20,
  small: 24,
  medium: 28,
  large: 32,
  extraLarge: 40,
  huge: 48,
} as const;

export const fontsFamily = {
  body: 'Manrope-Regular',
  subBody: 'Manrope-Medium',
  heading: 'Manrope-Bold',
  subHeading: 'Manrope-SemiBold',
};

export const fontConfig = {
  size: {
    ...spacing,
    true: 16,
  },
  lineHeight,
};

export const subBodyFontConfig = {
  face: {
    normal: {
      normal: fontsFamily.subBody,
      italic: fontsFamily.subBody,
    },
    bold: {
      normal: fontsFamily.body,
      italic: fontsFamily.body,
    },
  },
};

export const bodyFontConfig = {
  face: {
    normal: {
      normal: fontsFamily.subBody,
      italic: fontsFamily.subBody,
    },
    bold: {
      normal: fontsFamily.body,
      italic: fontsFamily.body,
    },
  },
};

export const subheadingFontConfig = {
  face: {
    normal: {
      normal: fontsFamily.subHeading,
      italic: fontsFamily.subHeading,
    },
    bold: {
      normal: fontsFamily.heading,
      italic: fontsFamily.heading,
    },
  },
};

export const headingFontConfig = {
  face: {
    normal: {
      normal: fontsFamily.subHeading,
      italic: fontsFamily.subHeading,
    },
    bold: {
      normal: fontsFamily.heading,
      italic: fontsFamily.heading,
    },
  },
};

export const fonts = {
  body: createFont({
    family: fontsFamily.body,
    ...fontConfig,
    ...bodyFontConfig,
  }),
  subBody: createFont({
    family: fontsFamily.subBody,
    ...fontConfig,
    ...subBodyFontConfig,
  }),
  heading: createFont({
    family: fontsFamily.heading,
    ...fontConfig,
    ...headingFontConfig,
  }),
  subHeading: createFont({
    family: fontsFamily.subHeading,
    ...fontConfig,
    ...subheadingFontConfig,
  }),
};
