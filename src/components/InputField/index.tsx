import { ComponentProps, forwardRef, useRef } from 'react';
import {
  createStyledContext,
  GetProps,
  Input,
  styled,
  useComposedRefs,
  XStack,
  YStack,
} from 'tamagui';
import { Text } from '../Text';

const InputFieldContext = createStyledContext({ disabled: false, size: null });

const StyledInput = styled(Input, {
  name: 'InputField',
  context: InputFieldContext,

  flex: 1,
  color: '$color',
  backgroundColor: 'transparent',
  borderWidth: '$0',
  fontFamily: '$subBody',
  placeholderTextColor: '$placeholderColor',

  variants: {
    size: {
      small: {
        fontSize: '$3.5',
        lineHeight: 20,
        height: '$9',
      },

      medium: {
        fontSize: '$4',
        lineHeight: 24,
        height: '$11',
      },

      large: {
        fontSize: '$4.5',
        lineHeight: 24,
        height: '$13',
      },
    } as const,
  },
});

const StyledLabel = styled(Text, {
  name: 'InputField',
  context: InputFieldContext,

  weight: 'medium',

  variants: {
    size: {
      small: {
        size: 'tiny',
      },

      medium: {
        size: 'small',
      },

      large: {
        size: 'medium',
      },
    },
  },
});

const StyledInputFieldFrame = styled(XStack, {
  name: 'InputField',
  context: InputFieldContext,

  borderWidth: '$px',
  borderColor: '$borderColor',
  width: '$full',
  paddingHorizontal: '$4',
  borderRadius: '$xl',
  backgroundColor: '$backgroundColor',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '$1',

  variants: {
    hasError: {
      true: {
        borderColor: '$errorBorderColor',
        backgroundColor: '$errorBackgroundColor',
      },
    },
    size: {
      small: {
        paddingVertical: '$1',
      },
      medium: {
        paddingVertical: '$1',
      },
      large: {
        paddingVertical: '$3',
      },
    },
  },
});

interface InputFieldProps extends ComponentProps<typeof StyledInput> {
  label?: string;
  hintText?: string;
  errorMessage?: string;
  prefix?: string;
  leftElement?: JSX.Element;
  rightElement?: JSX.Element;
  labelProps?: GetProps<typeof Text>;
  hintTextProps?: GetProps<typeof Text>;
  frameProps?: GetProps<typeof XStack>;
}

export const InputField = forwardRef<Input, InputFieldProps>(
  (
    {
      label,
      size = 'medium',
      hintText,
      errorMessage,
      prefix,
      leftElement,
      rightElement,
      labelProps,
      hintTextProps,
      frameProps,
      ...props
    },
    ref,
  ) => {
    const inputRef = useRef<Input>(null);
    const combineRef = useComposedRefs(ref, inputRef);

    const handlePress = () => {
      if (inputRef.current) {
        inputRef.current.focus(); // Focus the input when frame or label is pressed
      }
    };

    return (
      <YStack gap="$1">
        <StyledInputFieldFrame
          {...frameProps}
          size={size}
          hasError={!!errorMessage}
          onPress={handlePress}>
          <XStack flex={1} flexBasis={0} alignItems="center" gap="$2">
            {!!leftElement && <XStack flexShrink={0}>{leftElement}</XStack>}

            <YStack flex={1} flexBasis={0}>
              {label && <StyledLabel {...labelProps}>{label}</StyledLabel>}

              <XStack ai="center">
                {prefix && (
                  <Text weight="bold" height={frameProps?.height}>
                    {prefix}
                  </Text>
                )}
                <StyledInput {...props} ref={combineRef} size={size} />
              </XStack>

              {hintText && (
                <Text size="small" variant="inactive" {...hintTextProps}>
                  {hintText}
                </Text>
              )}
            </YStack>
          </XStack>

          {!!rightElement && <XStack flexShrink={0}>{rightElement}</XStack>}
        </StyledInputFieldFrame>

        {errorMessage && (
          <Text size="small" variant="error">
            {errorMessage}
          </Text>
        )}
      </YStack>
    );
  },
);
