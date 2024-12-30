import { Button } from '../Button';
import { PinInput } from '../PinInput';
import { Text } from '../Text';
import { useState } from 'react';
import { XStack, YStack } from 'tamagui';

interface VerifyOTPProps {
  title: string;
  description: JSX.Element;
  isDisabled?: boolean;
  errorMessage?: string;
  onComplete: (otp: string) => void;
  onResendOTP?: () => void;
}

export const VerifyOTP = ({
  title,
  description,
  isDisabled,
  errorMessage,
  onComplete,
  onResendOTP,
}: VerifyOTPProps) => {
  const [otp, setOtp] = useState('');

  return (
    <YStack px="$6" gap="$4">
      <YStack gap="$2">
        <Text size="extraLarge" weight="bold">
          {title}
        </Text>

        {description}
      </YStack>

      <XStack>
        <PinInput
          inputValues={otp}
          isDisabled={isDisabled}
          errorMessage={errorMessage}
          onComplete={onComplete}
          onSetPinCode={setOtp}
        />
      </XStack>

      {onResendOTP && (
        <XStack gap="$1">
          <Text variant="secondary">Didn&#39;t receive your code yet?</Text>
          <Button
            minHeight="auto"
            variant="ghost"
            fit={true}
            onPress={onResendOTP}>
            Re-send code.
          </Button>
        </XStack>
      )}
    </YStack>
  );
};
