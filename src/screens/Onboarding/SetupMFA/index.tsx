import { MainLayout } from '@/layouts';
import { SetupMFA } from '@/components';
import { SCREENS } from '@/constants';
import { AppStackScreenProps } from '@/interfaces';

type Props = AppStackScreenProps<typeof SCREENS.SETUP_MFA>;

export const SetupMFAScreen = ({ navigation }: Props) => {
  const handleRemindMeLater = () => {
    navigation.navigate(SCREENS.DEPOSIT);
  };

  const handleOpenMFASetup = () => {
    navigation.navigate(SCREENS.SETUP_AUTHENTICATOR);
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
