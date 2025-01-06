import { XStack } from 'tamagui';
import { useCallback, useEffect } from 'react';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { AppStackScreenProps } from '@/interfaces';

// Logic
import { dynamicClient } from '@/services/dynamic/client';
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

  const handleSuccess = useCallback(() => {
    onLoginSuccess();
  }, [onLoginSuccess]);

  useEffect(() => {
    dynamicClient.auth.on('authSuccess', onLoginSuccess);

    return dynamicClient.auth.off('authSuccess', onLoginSuccess);
  }, [onLoginSuccess]);

  const {
    mutate: verifyOTP,
    isPending,
    error,
  } = useVerifyOTPEmail({
    onSuccess: handleSuccess,
  });
  const { mutateAsync: resendOTP } = useResendOTPEmail();

  const handleVerifyOTPWithEmail = (otp: string) => {
    verifyOTP(otp);
  };

  return (
    <MainLayout>
      <VerifyOTP
        title="Welcome!"
        isDisabled={isPending}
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
