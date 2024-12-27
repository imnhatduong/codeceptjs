import { XStack } from 'tamagui';
import { Text, VerifyOTP } from '@/components';
import { SCREENS } from '@/constants';
import { AppStackScreenProps } from '@/interfaces';
import { MainLayout } from '@/layouts';
import { truncateEmailMiddle } from '@/utils';

type VerifyEmailOTPScreenProps = AppStackScreenProps<
  typeof SCREENS.VERIFY_EMAIL_OTP
>;

export const VerifyEmailOTPScreen = ({
  route: {
    params: { email },
  },
}: VerifyEmailOTPScreenProps) => {
  const handleVerifyOTP = () => {
    // TODO: Will integrate verify email OTP later on
  };

  const handleResendOTP = () => {
    // TODO: will integrate resend OTP
  };

  return (
    <MainLayout>
      <VerifyOTP
        title="Confirm code"
        description={
          <XStack gap="$1" maxWidth="$full" flexWrap="wrap">
            <Text size="small" variant="secondary">
              We&#39;ve sent a verification code to
            </Text>
            <Text size="small">{truncateEmailMiddle(email, 10)}</Text>
          </XStack>
        }
        onComplete={handleVerifyOTP}
        onResendOTP={handleResendOTP}
      />
    </MainLayout>
  );
};
