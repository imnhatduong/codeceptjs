// Interfaces
import { OnboardingStackScreenProps } from '@/interfaces';

// Constants
import { SCREENS } from '@/constants';

// Components
import { MainLayout } from '@/layouts';
import { SetupAuthenticator } from '@/components';

type Props = OnboardingStackScreenProps<typeof SCREENS.SETUP_AUTHENTICATOR>;

export const SetupAuthenticatorScreen = ({
  navigation,
  route: { params },
}: Props) => {
  const handlePressContinue = () => {
    navigation.navigate(SCREENS.MFA_VERIFICATION, {
      id: params.id,
    });
  };

  return (
    <MainLayout
      contentContainerStyle={{
        backgroundColor: '$green60',
      }}>
      <SetupAuthenticator {...params} onPressContinue={handlePressContinue} />
    </MainLayout>
  );
};
