// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { OnboardingStackScreenProps } from '@/interfaces';

// Apis
import { useRegisterMFA } from '@/apis';

// Components
import { MainLayout } from '@/layouts';
import { SetupMFA } from '@/components';
import { useAuthStore } from '@/stores';

type Props = OnboardingStackScreenProps<typeof SCREENS.SETUP_MFA>;

export const SetupMFAScreen = ({ navigation }: Props) => {
  const { isOnboarding } = useAuthStore();

  const { refetch } = useRegisterMFA();

  const handleRemindMeLater = () => {
    navigation.replace(SCREENS.SETUP_BIOMETRIC);
  };

  const handleOpenMFASetup = async () => {
    const { isSuccess, data } = await refetch();

    if (isSuccess && data) {
      navigation.navigate(SCREENS.SETUP_AUTHENTICATOR, {
        ...data,
      });
    }
  };

  return (
    <MainLayout
      contentContainerStyle={{
        backgroundColor: '$green60',
      }}>
      <SetupMFA
        hasRemindButton={isOnboarding}
        onRemindMeLater={handleRemindMeLater}
        onSetup={handleOpenMFASetup}
      />
    </MainLayout>
  );
};
