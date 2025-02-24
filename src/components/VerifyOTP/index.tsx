import { useState } from 'react';
import { XStack, YStack } from 'tamagui';
import { PinInput } from '../PinInput';
import { ResendButton } from '../ResendButton';
import { Text } from '../Text';

interface VerifyOTPProps {
  title: string;
  description: JSX.Element;
  disabled?: boolean;
  errorMessage?: string;
  onComplete: (otp: string) => void;
  onResendOTP?: () => Promise<void>;
}

export const VerifyOTP = ({
  title,
  description,
  disabled,
  errorMessage,
  onComplete,
  onResendOTP,
}: VerifyOTPProps) => {
  const [otp, setOtp] = useState('');

  return (
    <YStack px="$6" gap="$4">
      <YStack gap="$2">
        <Text size="extraLarge" weight="bold" testID="verify-otp-title">
          {title}
        </Text>

        {description}
      </YStack>

      <XStack>
        <PinInput
          inputValues={otp}
          isDisabled={disabled}
          errorMessage={errorMessage}
          onComplete={onComplete}
          onSetPinCode={setOtp}
        />
      </XStack>

      {onResendOTP && <ResendButton onResendOTP={onResendOTP} />}
    </YStack>
  );
};
