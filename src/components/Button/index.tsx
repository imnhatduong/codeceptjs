import { ComponentProps, LegacyRef, forwardRef } from 'react';
import { Spinner, XStack } from 'tamagui';
import {
  styled,
  createStyledContext,
  withStaticProperties,
  TamaguiElement,
} from '@tamagui/core';
import { Text } from '../Text';

const ButtonContext = createStyledContext({ variant: null, disabled: null });

const ButtonFrame = styled(XStack, {
  name: 'Button',
  tag: 'button',
  group: 'button',
  context: ButtonContext,

  minHeight: 44,
  borderWidth: 0,
  borderRadius: '$xl',

  gap: '$2',
  alignItems: 'center',
  justifyContent: 'center',

  variants: {
    variant: {
      primary: {
        backgroundColor: '$primaryBackground',

        pressStyle: {
          backgroundColor: '$primaryBackgroundPress',
        },

        disabledStyle: {
          backgroundColor: '$primaryBackgroundDisabled',
        },
      },

      secondary: {
        backgroundColor: '$secondaryBackground',
        shadowColor: '$shadowPrimary',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevationAndroid: 4,

        pressStyle: {
          backgroundColor: '$secondaryBackgroundPress',
        },

        disabledStyle: {
          backgroundColor: '$secondaryBackgroundDisabled',
        },
      },

      ghost: {
        backgroundColor: 'transparent',

        pressStyle: {
          backgroundColor: 'transparent',
        },

        disabledStyle: {
          backgroundColor: 'transparent',
        },
      },

      outline: {
        borderWidth: '$px',
        borderColor: '$borderPrimary',
        shadowColor: '$shadowPrimary',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevationAndroid: 4,
        backgroundColor: '$outlineBackground',

        pressStyle: {
          backgroundColor: '$outlineBackgroundPress',
        },

        disabledStyle: {
          backgroundColor: '$outlineBackgroundDisabled',
        },
      },
    },

    loading: {
      true: {},
    },

    fit: {
      false: {
        width: '$full',
      },
      true: {
        width: 'auto',
      },
    },
  } as const,

  defaultVariants: {
    variant: 'primary',
    fit: false,
  },
});

const ButtonText = styled(Text, {
  name: 'ButtonText',
  context: ButtonContext,

  weight: 'medium',
  size: 'medium',

  variants: {
    variant: {
      primary: {
        color: '$primaryColor',

        '$group-button-press': {
          color: '$primaryColorPress',
        },

        disabledStyle: {
          color: '$primaryColorDisabled',
        },
      },

      secondary: {
        color: '$secondaryColor',

        '$group-button-press': {
          color: '$secondaryColorPress',
        },

        disabledStyle: {
          color: '$secondaryColorDisabled',
        },
      },

      ghost: {
        color: '$secondaryColor',

        '$group-button-press': {
          color: '$secondaryColorPress',
        },

        disabledStyle: {
          color: '$secondaryColorDisabled',
        },
      },

      outline: {
        color: '$secondaryColor',

        '$group-button-press': {
          color: '$secondaryColorPress',
        },

        disabledStyle: {
          color: '$secondaryColorDisabled',
        },
      },
    },
    loading: {},
  } as const,
});

const IconWrapper = styled(
  Text,
  {
    name: 'ButtonText',
    context: ButtonContext,

    width: '$6',
    height: '$6',

    variants: {
      variant: {
        primary: {
          color: '$primaryColor',

          '$group-button-press': {
            color: '$primaryColorPress',
          },

          disabledStyle: {
            color: '$primaryColorDisabled',
          },
        },

        secondary: {
          color: '$secondaryColor',

          '$group-button-press': {
            color: '$secondaryColorPress',
          },

          disabledStyle: {
            color: '$secondaryColorDisabled',
          },
        },

        ghost: {
          color: '$secondaryColor',

          '$group-button-press': {
            color: '$secondaryColorPress',
          },

          disabledStyle: {
            color: '$secondaryColorDisabled',
          },
        },

        outline: {
          color: '$secondaryColor',

          '$group-button-press': {
            color: '$secondaryColorPress',
          },

          disabledStyle: {
            color: '$secondaryColorDisabled',
          },
        },
      },

      loading: {
        true: {
          position: 'absolute',
          justifyContent: 'center',
          alignItems: 'center',
        },
      },

      disabled: (value, { props }) => {
        switch ((props as { variant?: string }).variant) {
          case 'primary':
            return {
              color: value ? '$primaryColorDisabled' : '$primaryColor',
            };
          case 'secondary':
            return {
              color: value ? '$secondaryColorDisabled' : '$secondaryColor',
            };
          case 'ghost':
            return {
              color: value ? '$secondaryColorDisabled' : '$secondaryColor',
            };
          case 'outline':
            return {
              color: value ? '$secondaryColorDisabled' : '$secondaryColor',
            };
        }
      },
    } as const,
  },
  {
    inlineProps: new Set(['width', 'height', 'color', 'disabled']),
    accept: { color: 'color' } as const,
  },
);

const ButtonBase = withStaticProperties(ButtonFrame, {
  Text: ButtonText,
  Icon: IconWrapper,
});

interface ButtonProps extends ComponentProps<typeof ButtonBase> {
  isLoading?: boolean;
  startIcon?: JSX.Element;
  endIcon?: JSX.Element;
  textStyle?: ComponentProps<typeof ButtonText>;
}

export const Button = forwardRef<typeof ButtonBase, ButtonProps>(
  (
    {
      variant = 'primary',
      isLoading,
      disabled,
      textStyle,
      startIcon: StartIcon,
      endIcon: EndIcon,
      children,
      ...props
    },
    ref,
  ) => {
    const isDisabled = isLoading || disabled;

    return (
      <ButtonBase
        ref={ref as LegacyRef<TamaguiElement>}
        variant={variant}
        disabled={isDisabled}
        loading={isLoading}
        {...props}>
        {isLoading ? (
          <ButtonBase.Icon loading>
            <Spinner size="small" />
          </ButtonBase.Icon>
        ) : (
          <>
            {/* Start Icon */}
            {StartIcon && (
              <ButtonBase.Icon disabled={isDisabled}>
                {StartIcon}
              </ButtonBase.Icon>
            )}

            {/* Primary content */}
            <ButtonBase.Text disabled={isDisabled} {...textStyle}>
              {children}
            </ButtonBase.Text>

            {/* End Icon */}
            {EndIcon && (
              <ButtonBase.Icon disabled={isDisabled}>{EndIcon}</ButtonBase.Icon>
            )}
          </>
        )}
      </ButtonBase>
    );
  },
);
