import { XStack } from 'tamagui';
import { Text, VerifyOTP } from '@/components';
import { MainLayout } from '@/layouts';

export const MFAVerificationScreen = ({}) => {
  const handleVerifyOTP = () => {
    // TODO: handle verify OTP
  };

  return (
    <MainLayout>
      <VerifyOTP
        title="Enter code"
        hasResendOTP={false}
        description={
          <XStack gap="$1" maxWidth="$full" flexWrap="wrap">
            <Text size="small" variant="secondary">
              Enter the 6-digit code from your authenticator app.
            </Text>
          </XStack>
        }
        onComplete={handleVerifyOTP}
      />
    </MainLayout>
  );
};
