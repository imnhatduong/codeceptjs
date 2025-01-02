import { useState } from 'react';
import { XStack } from 'tamagui';

import { TIMING } from '@/constants';
import { useCountdown } from '@/hooks';

import { Text } from '../Text';
import { Button } from '../Button';

interface ResendButtonProps {
  onResendOTP: () => Promise<void>;
}

export const ResendButton = ({ onResendOTP }: ResendButtonProps) => {
  const { isCounting, countdown, startCountdown } = useCountdown(
    TIMING.OTP_REMAINING,
  );
  const [isLoading, setIsLoading] = useState(false);

  const handleResentCode = () => {
    setIsLoading(true);
    onResendOTP()
      .then(startCountdown)
      .finally(() => setIsLoading(false));
  };

  const formattedRemainingTime = (): string => {
    const seconds = countdown % 60;
    const minutes = Math.floor(countdown / 60);
    const times = minutes ? `${minutes}:${seconds}` : seconds;

    return `Re-send code in ${times}.`;
  };

  return isCounting ? (
    <XStack gap="$1">
      <Text variant="secondary" size="small">
        {formattedRemainingTime()}
      </Text>

      <Text size="small">Code sent</Text>
    </XStack>
  ) : (
    <XStack gap="$1">
      <Text variant="secondary" size="small">
        Didn&#39;t receive your code yet?
      </Text>
      <Button
        minHeight="auto"
        variant="ghost"
        fit={true}
        disabled={isLoading}
        textStyle={{ size: 'small' }}
        onPress={handleResentCode}>
        Re-send code.
      </Button>
    </XStack>
  );
};
