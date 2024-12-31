import { useCallback, useEffect, useState } from 'react';
import { YStack, Image } from 'tamagui';
import { useShallow } from 'zustand/react/shallow';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { AppStackScreenProps } from '@/interfaces';

// Logic
import { useAuthStore } from '@/stores';
import { isIOS } from '@/utils';

// Components
import { MainLayout } from '@/layouts';
import { Button, Text } from '@/components';
import { LockIcon } from '@/icons';
import { useBiometric } from '@/hooks/useBiometric';

type Props = AppStackScreenProps<typeof SCREENS.SETUP_BIOMETRIC>;

export const SetupBiometricScreen = ({ navigation }: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const { checkSupportedAuthentication, authenticate } = useBiometric();
  const [biometricType] = useAuthStore(
    useShallow(state => [state.biometricType]),
  );

  useEffect(() => {
    if (biometricType) {
      authenticate(biometricType);
    }
  }, [biometricType, authenticate]);

  const handleNavigate = useCallback(() => {
    navigation.navigate(SCREENS.DEPOSIT_TOKEN_SELECTION);
  }, [navigation]);

  const handleSetupBiometric = useCallback(async () => {
    // TODO: Call API to save user's biometric status on server
    // Using real loading when request api
    setIsLoading(true);
    await checkSupportedAuthentication();
    handleNavigate();
    setIsLoading(false);
  }, [checkSupportedAuthentication, handleNavigate]);

  return (
    <MainLayout>
      <YStack
        flex={1}
        flexBasis={0}
        justifyContent="space-between"
        w="$full"
        px="$6">
        <YStack gap="$2">
          <Text size="extraLarge" weight="bold">
            {`Enable ${isIOS() ? 'Face ID' : 'Touch ID'}?`}
          </Text>
          <Text size="small" opacity={0.8}>
            Instantly and securely log in to your account.
          </Text>
          <YStack
            alignItems="center"
            justifyContent="center"
            width="$full"
            py="$8"
            br="$4"
            bw="$px"
            borderColor="$green70"
            bg="$green80"
            mt="$4">
            <Image
              source={require('@/assets/images/bg-grid.png')}
              position="absolute"
            />
            <LockIcon />
          </YStack>
        </YStack>

        <YStack gap="$2">
          <Button variant="ghost" onPress={handleNavigate}>
            Remind me later
          </Button>
          <Button isLoading={isLoading} onPress={handleSetupBiometric}>
            Set up now
          </Button>
        </YStack>
      </YStack>
    </MainLayout>
  );
};
