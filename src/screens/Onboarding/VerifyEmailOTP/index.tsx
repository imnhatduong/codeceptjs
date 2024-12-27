import { XStack } from 'tamagui';
import { Text, VerifyOTP } from '@/components';
import { SCREENS } from '@/constants';
import { AppStackScreenProps } from '@/interfaces';
import { MainLayout } from '@/layouts';
import { truncateEmailMiddle } from '@/utils';
import { useResendOTPEmail, useVerifyOTPEmail } from '@/apis';

type VerifyEmailOTPScreenProps = AppStackScreenProps<
  typeof SCREENS.VERIFY_EMAIL_OTP
>;

export const VerifyEmailOTPScreen = ({
  navigation,
  route: {
    params: { email },
  },
}: VerifyEmailOTPScreenProps) => {
  const {
    mutate: verifyOTP,
    isPending,
    error,
  } = useVerifyOTPEmail({
    onSuccess: () => navigation.replace(SCREENS.SETUP_MFA),
  });
  const { mutate: resendOTP } = useResendOTPEmail();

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
        onComplete={verifyOTP}
        onResendOTP={resendOTP}
      />
    </MainLayout>
  );
};
