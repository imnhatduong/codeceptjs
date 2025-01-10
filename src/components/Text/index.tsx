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
      },

      tiny: {
        fontSize: '$3',
        lineHeight: 16,
      },

      small: {
        fontSize: '$3.5',
        lineHeight: 20,
      },

      medium: {
        fontSize: '$4',
        lineHeight: 24,
      },

      large: {
        fontSize: '$4.5',
        lineHeight: 24,
      },

      extraLarge: {
        fontSize: '$5',
        lineHeight: 28,
      },

      ultraLarge: {
        fontSize: '$6',
        lineHeight: 32,
      },

      superLarge: {
        fontSize: '$7',
        lineHeight: 36,
      },

      megaLarge: {
        fontSize: '$8',
        lineHeight: 40,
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
