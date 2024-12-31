import { XStack } from 'tamagui';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { AppStackScreenProps } from '@/interfaces';

// Logic
import { useResendOTPEmail, useVerifyOTPEmail } from '@/apis';
import { truncateEmailMiddle } from '@/utils';

// Components
import { Text, VerifyOTP } from '@/components';
import { MainLayout } from '@/layouts';
import { dynamicClient } from '@/services/dynamic/client';
import { saveToken, useAuthStore, useUserStore } from '@/stores';
import { useShallow } from 'zustand/react/shallow';

type VerifyEmailOTPScreenProps = AppStackScreenProps<
  typeof SCREENS.VERIFY_EMAIL_OTP
>;

export const VerifyEmailOTPScreen = ({
  navigation,
  route: {
    params: { email },
  },
}: VerifyEmailOTPScreenProps) => {
  const [setUser] = useUserStore(useShallow(state => [state.setUser]));
  const [setIsAuthenticated, setToken] = useAuthStore(
    useShallow(state => [state.setIsAuthenticated, state.setToken]),
  );

  const handleSuccess = async () => {
    const token = dynamicClient.auth.token;
    const user = dynamicClient.auth.authenticatedUser;

    if (token) {
      setToken(token);
      setIsAuthenticated(true);
      if (user) {
        setUser(user);
      }
      navigation.replace(SCREENS.SETUP_MFA);
    }
  };

  const {
    mutate: verifyOTP,
    isPending,
    error,
  } = useVerifyOTPEmail({
    onSuccess: handleSuccess,
  });
  const { mutate: resendOTP } = useResendOTPEmail();

  const handleVerifyOTPWithEmail = (otp: string) => {
    verifyOTP(otp);
  };

  const handleResendOTP = () => {
    resendOTP();
  };

  return (
    <MainLayout>
      <VerifyOTP
        title="Confirm code"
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
        onResendOTP={handleResendOTP}
      />
    </MainLayout>
  );
};
