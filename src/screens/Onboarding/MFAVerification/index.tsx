import { XStack } from 'tamagui';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { OnboardingStackScreenProps } from '@/interfaces';

// Apis
import { useVerifyMFA } from '@/apis';

// Components
import { MainLayout } from '@/layouts';
import { Text, VerifyOTP } from '@/components';

type Props = OnboardingStackScreenProps<typeof SCREENS.MFA_VERIFICATION>;

export const MFAVerificationScreen = ({
  navigation,
  route: {
    params: { id },
  },
}: Props) => {
  const handleNavigate = () => {
    navigation.navigate(SCREENS.SETUP_BIOMETRIC);
  };

  const { mutate: verifyMFA, isPending, error } = useVerifyMFA(handleNavigate);
  const handleVerifyOTP = (code: string) => {
    verifyMFA({
      id,
      code,
    });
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
              Enter the 6-digit code from your authenticator app.
            </Text>
          </XStack>
        }
        onComplete={handleVerifyOTP}
      />
    </MainLayout>
  );
};
