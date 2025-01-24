// Logic
import { useAuthStore } from '@/stores';
import { checkAvailableBiometricsAtDevice } from '@/utils/biometric';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { BiometricPermission, SecurityStackScreenProps } from '@/interfaces';

// Components
import { ScanFace, Smartphone } from '@tamagui/lucide-icons';
import { Separator, YStack } from 'tamagui';
import { MainHeading, SecurityItem, Text, Button } from '@/components';
import { MainLayout } from '@/layouts';

type Props = SecurityStackScreenProps<typeof SCREENS.SECURITY>;

export const SecuritySettingScreen = ({ navigation }: Props) => {
  const [
    isEnabledBiometric,
    mfa,
    biometricType,
    biometricPermission,
    setEnabledBiometric,
  ] = useAuthStore(state => [
    state.isEnabledBiometric,
    state.mfa,
    state.biometricType,
    state.biometricPermission,
    state.setEnabledBiometric,
  ]);

  const handleUpdateMFA = () => {
    navigation.navigate(SCREENS.MFA_STACK, {
      screen: mfa.count > 0 ? SCREENS.MFA_DEVICES : SCREENS.SETUP_MFA,
    });
  };

  const handleUpdateBiometric = async () => {
    const available = await checkAvailableBiometricsAtDevice({
      showNotification: true,
    });

    if (!available) {
      return;
    }

    if (biometricPermission === BiometricPermission.GRANTED) {
      setEnabledBiometric(!isEnabledBiometric);
    } else {
      navigation.navigate(SCREENS.SETUP_BIOMETRIC);
    }
  };

  return (
    <MainLayout
      contentContainerStyle={{
        backgroundColor: '$green60',
      }}>
      <YStack f={1} px="$6" w="$full" justifyContent="space-between">
        <YStack f={1}>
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
            {biometricType && (
              <SecurityItem
                title={biometricType}
                description={`Protect the app with ${biometricType}.`}
                isChecked={isEnabledBiometric}
                label="More secure"
                icon={<ScanFace color="$white55" size="$4" />}
                onChange={handleUpdateBiometric}
                onDetail={handleUpdateBiometric}
              />
            )}
          </YStack>
        </YStack>

        <YStack alignItems="center" gap="$4">
          <Text size="small" variant="secondary">
            See something that doesn't look right
          </Text>
          <Button
            variant="secondary"
            borderWidth="$px"
            borderColor="$borderPrimary">
            Contact support
          </Button>
        </YStack>
      </YStack>
    </MainLayout>
  );
};
