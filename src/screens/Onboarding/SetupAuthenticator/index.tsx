import { MainLayout } from '@/layouts';
import { SetupAuthenticator } from '@/components';
import { AppStackScreenProps } from '@/interfaces';
import { SCREENS } from '@/constants';

type Props = AppStackScreenProps<typeof SCREENS.SETUP_AUTHENTICATOR>;

const MOCK_CODE = '6FAAX2YSZBF63WE264MYNGILLVBUTW3N';

export const SetupAuthenticatorScreen = ({ navigation }: Props) => {
  const handlePressContinue = () => {
    navigation.navigate(SCREENS.MFA_VERIFICATION);
  };

  return (
    <MainLayout>
      <SetupAuthenticator
        code={MOCK_CODE}
        onPressContinue={handlePressContinue}
      />
    </MainLayout>
  );
};
