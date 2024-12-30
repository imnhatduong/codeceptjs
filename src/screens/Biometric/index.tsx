import { useState } from 'react';
import { YStack } from 'tamagui';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { AppStackScreenProps } from '@/interfaces';

// Logic
import { useUserStore } from '@/stores';
import { isIOS } from '@/utils';

// Components
import { MainLayout } from '@/layouts';
import { Button, Text } from '@/components';
import { Fingerprint, ScanFace } from '@tamagui/lucide-icons';
import { SuccessIcon } from '@/icons';

type Props = AppStackScreenProps<typeof SCREENS.SETUP_BIOMETRIC>;

export const SetupBiometricScreen = ({ navigation }: Props) => {
  const { isEnabledBiometric, setEnabledBiometric } = useUserStore();
  const [isLoading, setIsLoading] = useState(false);

  const handleNavigate = () => {
    navigation.navigate(SCREENS.DEPOSIT_TOKEN_SELECTION);
  };

  const handleSetupBiometric = () => {
    if (isEnabledBiometric) {
      handleNavigate();
    } else {
      // TODO: Call API to save user's biometric status on server
      // Using real loading when request api
      setIsLoading(true);

      setTimeout(() => {
        setEnabledBiometric(true);
        setIsLoading(false);
      }, 1000);
    }
  };

  return (
    <MainLayout>
      <YStack flex={1} flexBasis={0} justifyContent="space-between">
        <YStack gap="$2">
          <Text size="extraLarge" weight="bold">
            Set up biometric authentication
          </Text>
          <Text size="small" opacity={0.8}>
            Add additional security to keep your funds safe.
          </Text>
          <YStack
            alignItems="center"
            justifyContent="center"
            width="$full"
            h={200}
            br="$4"
            bw="$px"
            borderColor="$green70"
            bg={isEnabledBiometric ? 'transparent' : '$green80'}
            mt="$4">
            {isEnabledBiometric ? (
              <>
                <SuccessIcon />
                <Text weight="bold" size="large" mt="$4">
                  Biometric is enabled
                </Text>
              </>
            ) : (
              <>
                {isIOS() ? (
                  <ScanFace size={80} opacity={0.8} />
                ) : (
                  <Fingerprint size={80} opacity={0.8} />
                )}
              </>
            )}
          </YStack>
        </YStack>

        <YStack gap="$2">
          <Button variant="ghost" onPress={handleNavigate}>
            Remind me later
          </Button>
          <Button isLoading={isLoading} onPress={handleSetupBiometric}>
            {isEnabledBiometric ? 'Continue' : 'Enable now'}
          </Button>
        </YStack>
      </YStack>
    </MainLayout>
  );
};
