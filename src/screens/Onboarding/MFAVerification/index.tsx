import { useShallow } from 'zustand/react/shallow';
import { useCallback } from 'react';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { MfaStackScreenProps } from '@/interfaces';

// Apis
import { useDeleteMFA, useVerifyMFA } from '@/apis';
import { useAuthStore } from '@/stores';

// Components
import { MainLayout } from '@/layouts';
import { Text, VerifyOTP } from '@/components';
import { XStack } from 'tamagui';

type Props = MfaStackScreenProps<typeof SCREENS.MFA_VERIFICATION>;

export const MFAVerificationScreen = ({
  navigation,
  route: {
    params: { id },
  },
}: Props) => {
  const [isOnboarding, isDeletingMfa, setIsDeletingMfa] = useAuthStore(
    useShallow(state => [
      state.isOnboarding,
      state.isDeletingMfa,
      state.setIsDeletingMfa,
    ]),
  );

  const handleDeleteSuccess = useCallback(async () => {
    setIsDeletingMfa(false);
    navigation.navigate(SCREENS.SECURITY);
  }, [navigation, setIsDeletingMfa]);

  const { mutate: deleteMFA, isPending: isDeleting } =
    useDeleteMFA(handleDeleteSuccess);

  const handleVerifyMfaSuccess = () => {
    if (isOnboarding) {
      navigation.navigate(SCREENS.SETUP_BIOMETRIC);
      return;
    }

    if (isDeletingMfa) {
      deleteMFA(id);
    } else {
      navigation.navigate(SCREENS.MFA_DEVICES);
    }
  };

  const {
    mutate: verifyMFA,
    isPending,
    error,
  } = useVerifyMFA(handleVerifyMfaSuccess);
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
        disabled={isPending || isDeleting}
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
