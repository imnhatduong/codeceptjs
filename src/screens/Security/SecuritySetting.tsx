import { useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';

// Logic
import { isIOS } from '@/utils';
import { useGetMFA } from '@/apis';
import { useAuthStore } from '@/stores';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { SecurityStackScreenProps } from '@/interfaces';

// Components
import { ScanFace, Smartphone } from '@tamagui/lucide-icons';
import { Separator, YStack } from 'tamagui';
import { MainHeading, SecurityItem } from '@/components';
import { MainLayout } from '@/layouts';

type Props = SecurityStackScreenProps<typeof SCREENS.SECURITY>;

export const SecuritySettingScreen = ({ navigation }: Props) => {
  const { refetch } = useGetMFA();

  useEffect(() => {
    refetch();
  }, [refetch]);

  const [isEnabledBiometric, mfa] = useAuthStore(
    useShallow(state => [state.isEnabledBiometric, state.mfa]),
  );

  const handleUpdateMFA = () => {
    navigation.navigate(SCREENS.MFA_STACK, {
      screen: mfa.count > 0 ? SCREENS.MFA_DEVICES : SCREENS.SETUP_MFA,
    });
  };

  const handleUpdateBiometric = () => {
    navigation.navigate(SCREENS.SETUP_BIOMETRIC);
  };

  return (
    <MainLayout>
      <YStack f={1} px="$6" w="$full">
        <MainHeading
          title="Choose a login method"
          description="If you close the app, you’ll need to login again. Make it easy with a quick access option."
        />
        <YStack gap="$4" mt="$6" f={1}>
          <SecurityItem
            title="MFA"
            description="Protect the app with multi-factor authentication."
            isChecked={mfa.count > 0}
            icon={<Smartphone color="$white55" size="$4" />}
            onChange={handleUpdateMFA}
            onDetail={handleUpdateMFA}
          />
          <Separator borderColor="$green35" />
          <SecurityItem
            title={isIOS() ? 'Face ID' : 'Touch ID'}
            description={`Protect the app with ${isIOS() ? 'Face ID' : 'Touch ID'}.`}
            isChecked={isEnabledBiometric}
            label="More secure"
            icon={<ScanFace color="$white55" size="$4" />}
            onChange={handleUpdateBiometric}
          />
        </YStack>
      </YStack>
    </MainLayout>
  );
};
