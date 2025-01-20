import { XStack } from 'tamagui';
import { useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { AppStackScreenProps } from '@/interfaces';

// Logic
import { dynamicClient } from '@/services';
import { useResendOTPEmail, useVerifyOTPEmail } from '@/apis';
import { truncateEmailMiddle } from '@/utils';
import { useAuth } from '@/hooks';

// Components
import { Text, VerifyOTP } from '@/components';
import { MainLayout } from '@/layouts';

type VerifyEmailOTPScreenProps = AppStackScreenProps<
  typeof SCREENS.VERIFY_EMAIL_OTP
>;

export const VerifyEmailOTPScreen = ({
  route: {
    params: { email },
  },
}: VerifyEmailOTPScreenProps) => {
  const { onLoginSuccess } = useAuth();

  useFocusEffect(
    useCallback(() => {
      dynamicClient.auth.once('authSuccess', onLoginSuccess);

      return () => {
        dynamicClient.auth.off('authSuccess', onLoginSuccess);
      };
    }, [onLoginSuccess]),
  );

  const { mutate: verifyOTP, isPending, error } = useVerifyOTPEmail();
  const { mutateAsync: resendOTP } = useResendOTPEmail();

  const handleVerifyOTPWithEmail = (otp: string) => {
    verifyOTP(otp);
  };

  return (
    <MainLayout>
      <VerifyOTP
        title="Welcome!"
        disabled={isPending}
        errorMessage={error}
        description={
          <XStack gap="$1" maxWidth="$full" flexWrap="wrap">
            <Text size="small" variant="secondary">
              We&#39;ve sent a verification code to
            </Text>
            <Text size="small">{truncateEmailMiddle(email, 10)}</Text>
          </XStack>
        }
        onComplete={handleVerifyOTPWithEmail}
        onResendOTP={resendOTP}
      />
    </MainLayout>
  );
};
