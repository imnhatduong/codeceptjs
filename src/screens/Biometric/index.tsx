import { useCallback, useState } from 'react';
import { YStack, Image } from 'tamagui';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { OnboardingStackScreenProps, BiometricPermission } from '@/interfaces';

// Logic
import { checkAvailableBiometricsAtDevice } from '@/utils/biometric';
import { useAuthStore } from '@/stores';

// Components
import { MainLayout } from '@/layouts';
import { Button, Text } from '@/components';
import { LockIcon } from '@/icons';
import { Alert } from 'react-native';

type Props = OnboardingStackScreenProps<typeof SCREENS.SETUP_BIOMETRIC>;

export const SetupBiometricScreen = ({ navigation }: Props) => {
  const [isLoading, setIsLoading] = useState(false);

  const [
    isOnboarding,
    biometricType,
    biometricPermission,
    setEnabledBiometric,
    setBiometricPermission,
  ] = useAuthStore(state => [
    state.isOnboarding,
    state.biometricType,
    state.biometricPermission,
    state.setEnabledBiometric,
    state.setBiometricPermission,
  ]);

  const handleNavigate = useCallback(() => {
    if (isOnboarding) {
      navigation.navigate(SCREENS.DEPOSIT_STACK, {
        screen: SCREENS.FUNDING,
      });
    } else {
      navigation.goBack();
    }
  }, [isOnboarding, navigation]);

  const handleAllowBiometric = () => {
    setEnabledBiometric(true);
    setBiometricPermission(BiometricPermission.GRANTED);
    handleNavigate();
  };

  const handleCancelBiometric = () => {
    setEnabledBiometric(false);
    setBiometricPermission(BiometricPermission.DENIED);
    handleNavigate();
  };

  const handleSetupBiometric = async () => {
    setIsLoading(true);
    const available = await checkAvailableBiometricsAtDevice({
      showNotification: true,
      callback: handleNavigate,
    });

    if (available) {
      if (biometricPermission === BiometricPermission.GRANTED) {
        setEnabledBiometric(true);
        handleNavigate();
      } else {
        Alert.alert(
          `Do you want to allow "Defi" to use ${biometricType}?`,
          'Defi needs to authenticate',
          [
            {
              text: "Don't Allow",
              onPress: handleCancelBiometric,
              style: 'cancel',
            },
            {
              text: 'Allow',
              onPress: handleAllowBiometric,
            },
          ],
        );
      }
    }

    setIsLoading(false);
  };

  return (
    <MainLayout
      contentContainerStyle={{
        backgroundColor: '$green60',
      }}>
      <YStack
        flex={1}
        flexBasis={0}
        justifyContent="space-between"
        w="$full"
        px="$6">
        <YStack gap="$2">
          <Text size="extraLarge" weight="bold">
            {`Enable ${biometricType || 'Biometric'}?`}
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
          {isOnboarding && (
            <Button variant="ghost" onPress={handleNavigate}>
              Remind me later
            </Button>
          )}
          <Button isLoading={isLoading} onPress={handleSetupBiometric}>
            Set up now
          </Button>
        </YStack>
      </YStack>
    </MainLayout>
  );
};
