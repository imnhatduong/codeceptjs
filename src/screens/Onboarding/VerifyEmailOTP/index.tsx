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

type VerifyEmailOTPScreenProps = AppStackScreenProps<
  typeof SCREENS.VERIFY_EMAIL_OTP
>;

export const VerifyEmailOTPScreen = ({
  navigation,
  route: {
    params: { email, verificationUUID },
  },
}: VerifyEmailOTPScreenProps) => {
  const handleDirectToSetupMFA = () => {
    navigation.replace(SCREENS.SETUP_MFA);
  };

  const {
    mutate: verifyOTP,
    isPending,
    error,
  } = useVerifyOTPEmail(handleDirectToSetupMFA);
  const { mutate: resendOTP } = useResendOTPEmail();

  const handleVerifyOTPWithEmail = (otp: string) => {
    verifyOTP({ verificationToken: otp, verificationUUID });
  };

  const handleResendOTP = () => {
    resendOTP({ email, verificationUUID });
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
