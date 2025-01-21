import { Text as TextBase, styled } from 'tamagui';

export const Text = styled(TextBase, {
  name: 'Text',
  color: '$color',

  variants: {
    variant: {
      default: {
        color: '$color',
      },

      reversal: {
        color: '$reversalColor',
      },

      primary: {
        color: '$primaryColor',
      },

      secondary: {
        color: '$secondaryColor',
      },

      success: {
        color: '$successColor',
      },

      error: {
        color: '$errorColor',
      },

      warning: {
        color: '$warningColor',
      },

      placeholder: {
        color: '$placeholderColor',
      },

      inactive: {
        color: '$inactiveColor',
      },
    },

    size: {
      extraTiny: {
        fontSize: '$2.5',
        lineHeight: 12,
        maxFontSizeMultiplier: 2,
      },

      tiny: {
        fontSize: '$3',
        lineHeight: 16,
        maxFontSizeMultiplier: 2,
      },

      small: {
        fontSize: '$3.5',
        lineHeight: 20,
        maxFontSizeMultiplier: 2,
      },

      medium: {
        fontSize: '$4',
        lineHeight: 24,
        maxFontSizeMultiplier: 1.5,
      },

      large: {
        fontSize: '$4.5',
        lineHeight: 24,
        maxFontSizeMultiplier: 1.5,
      },

      extraLarge: {
        fontSize: '$5',
        lineHeight: 28,
        maxFontSizeMultiplier: 1.3,
      },

      ultraLarge: {
        fontSize: '$6',
        lineHeight: 32,
        maxFontSizeMultiplier: 1.3,
      },

      superLarge: {
        fontSize: '$7',
        lineHeight: 36,
        maxFontSizeMultiplier: 1.3,
      },

      megaLarge: {
        fontSize: '$8',
        lineHeight: 40,
        maxFontSizeMultiplier: 1.3,
      },
    },

    weight: {
      bold: {
        fontFamily: '$heading',
        fontWeight: '700',
      },
      medium: {
        fontFamily: '$subHeading',
        fontWeight: '600',
      },
      normal: {
        fontFamily: '$body',
        fontWeight: 'normal',
      },
    },
  } as const,

  defaultVariants: {
    size: 'medium',
    weight: 'normal',
  },
});
