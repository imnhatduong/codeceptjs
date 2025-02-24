import { useCallback, useRef, useState } from 'react';
import { Platform, StyleSheet } from 'react-native';
import { Input, styled, XStack, YStack } from 'tamagui';

import { OTP_FIELD_NUMBER } from '@/constants';
import { Text } from '../Text';
import { InputSelection } from './InputSelection';

interface PinInputProps {
  inputValues: string;
  errorMessage?: string;
  helperText?: string;
  inputAccessoryViewID?: string;
  isDisabled?: boolean;
  onComplete: (value: string) => void;
  onSetPinCode: (value: string) => void;
  onInputFocus?: () => void;
}

const StyledCell = styled(XStack, {
  name: 'PinInput',

  flex: 1,
  maxWidth: '$dimension',
  height: '$dimension',

  alignItems: 'center',
  backgroundColor: '$backgroundColor',
  borderColor: '$borderColor',
  borderRadius: '$xl',
  borderWidth: '$px',
  elevationAndroid: 4,
  justifyContent: 'center',
  shadowColor: '$shadowPrimary',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.25,
  shadowRadius: 4,

  disabledStyle: {
    backgroundColor: '$backgroundColorDisabled',
  },

  variants: {
    isActive: {
      true: {
        borderColor: '$borderColorActive',
      },
    },
    hasError: {
      true: {
        borderColor: '$errorBorderColor',
        backgroundColor: '$errorBackgroundColor',
      },
    },
  },
});

export const PinInput = ({
  inputValues,
  errorMessage,
  helperText,
  inputAccessoryViewID,
  isDisabled,
  onInputFocus,
  onComplete,
  onSetPinCode,
}: PinInputProps) => {
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<Input>(null);

  const handleFocusInput = useCallback(() => {
    inputRef.current?.focus();
    setFocused(true);
    onInputFocus?.();
  }, [onInputFocus]);

  const handleBlurInput = useCallback(() => {
    inputRef.current?.blur();
    setFocused(false);
  }, []);

  const handleChangeText = useCallback(
    (code: string) => {
      const filteredText = code.replace(/[^0-9]/g, '');

      if (filteredText !== code) return;

      onSetPinCode(filteredText);

      if (filteredText.length === OTP_FIELD_NUMBER) {
        onComplete(filteredText);
      }
    },
    [onComplete, onSetPinCode],
  );

  const renderCell = useCallback(
    (index: number) => {
      const cellFocused = focused && index === inputValues.length;
      const filled = index < inputValues.length;
      const pinCodeChar = inputValues.charAt(index);

      const isCellText = Boolean(filled && pinCodeChar);
      const isShowInputSelection = cellFocused && !isCellText && !isDisabled;

      return (
        <StyledCell
          key={index}
          disabled={isDisabled}
          isActive={cellFocused && !isDisabled}
          hasError={!!errorMessage}
          onPress={handleFocusInput}>
          {isShowInputSelection && <InputSelection />}
          {isCellText && (
            <Text size="ultraLarge" weight="bold">
              {pinCodeChar}
            </Text>
          )}
        </StyledCell>
      );
    },
    [errorMessage, focused, handleFocusInput, inputValues, isDisabled],
  );

  return (
    <YStack gap="$2" width="$full">
      <XStack alignItems="center" justifyContent="space-between" gap="$1.5">
        {[...Array(OTP_FIELD_NUMBER)].map((_, indx) => renderCell(indx))}
      </XStack>

      <Input
        {...StyleSheet.absoluteFillObject}
        ref={inputRef}
        testID="otp-input"
        accessibilityLabel="OTP Input"
        autoComplete={Platform.OS === 'android' ? 'sms-otp' : 'one-time-code'}
        autoFocus
        disabled={isDisabled}
        disableFullscreenUI
        inputAccessoryViewID={inputAccessoryViewID}
        inputMode="numeric"
        keyboardType="number-pad"
        maxLength={OTP_FIELD_NUMBER}
        numberOfLines={1}
        h="$full"
        opacity={0.011}
        borderWidth="$0"
        returnKeyType="done"
        selectTextOnFocus
        selection={{
          start: inputValues.length,
          end: inputValues.length,
        }}
        spellCheck={false}
        textContentType="oneTimeCode"
        value={inputValues}
        onBlur={handleBlurInput}
        onChangeText={handleChangeText}
        onFocus={handleFocusInput}
      />

      {helperText && (
        <Text size="small" variant="inactive">
          {helperText}
        </Text>
      )}

      {errorMessage && (
        <Text size="small" variant="error">
          {errorMessage}
        </Text>
      )}
    </YStack>
  );
};
