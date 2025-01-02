// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { OnboardingStackScreenProps } from '@/interfaces';

// Apis
import { useRegisterMFA } from '@/apis';

// Components
import { MainLayout } from '@/layouts';
import { SetupMFA } from '@/components';

type Props = OnboardingStackScreenProps<typeof SCREENS.SETUP_MFA>;

export const SetupMFAScreen = ({ navigation }: Props) => {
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
    <MainLayout>
      <SetupMFA
        hasRemindButton={true}
        onRemindMeLater={handleRemindMeLater}
        onSetup={handleOpenMFASetup}
      />
    </MainLayout>
  );
};
