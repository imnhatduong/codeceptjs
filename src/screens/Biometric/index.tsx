import { useCallback, useEffect, useState } from 'react';
import { YStack, Image } from 'tamagui';
import { useShallow } from 'zustand/react/shallow';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { OnboardingStackScreenProps, BiometricPermission } from '@/interfaces';

// Logic
import { useAuthStore } from '@/stores';
import { isIOS } from '@/utils';

// Components
import { MainLayout } from '@/layouts';
import { Button, Text } from '@/components';
import { LockIcon } from '@/icons';
import { Alert } from 'react-native';

type Props = OnboardingStackScreenProps<typeof SCREENS.SETUP_BIOMETRIC>;

export const SetupBiometricScreen = ({ navigation }: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const [
    biometricType,
    biometricPermission,
    checkAvailableBiometric,
    setEnabledBiometric,
    setBiometricPermission,
  ] = useAuthStore(
    useShallow(state => [
      state.biometricType,
      state.biometricPermission,
      state.checkAvailableBiometric,
      state.setEnabledBiometric,
      state.setBiometricPermission,
    ]),
  );

  const handleAllowBiometric = useCallback(() => {
    setEnabledBiometric(true);
    setBiometricPermission(BiometricPermission.GRANTED);
  }, [setBiometricPermission, setEnabledBiometric]);

  const handleCancelBiometric = useCallback(() => {
    setBiometricPermission(BiometricPermission.DENIED);
    setEnabledBiometric(false);
  }, [setBiometricPermission, setEnabledBiometric]);

  useEffect(() => {
    if (biometricPermission === BiometricPermission.GRANTED) {
      navigation.navigate(SCREENS.DEPOSIT_STACK, {
        screen: SCREENS.DEPOSIT_TOKEN_SELECTION,
      });
    }
  }, [biometricPermission, navigation]);

  useEffect(() => {
    if (
      biometricType &&
      biometricPermission === BiometricPermission.UNDETERMINED
    ) {
      Alert.alert(
        `Do you want to "Defi" to use ${isIOS() ? 'Face ID' : 'Touch ID'}?`,
        'Defi needs to authenticate',
        [
          {
            text: 'Allow',
            onPress: handleAllowBiometric,
          },
          {
            text: "Don't Allow",
            onPress: handleCancelBiometric,
            style: 'cancel',
          },
        ],
      );
    }
  }, [
    biometricPermission,
    biometricType,
    handleAllowBiometric,
    handleCancelBiometric,
  ]);

  const handleNavigate = useCallback(() => {
    navigation.navigate(SCREENS.DEPOSIT_STACK, {
      screen: SCREENS.DEPOSIT_TOKEN_SELECTION,
    });
  }, [navigation]);

  const handleSetupBiometric = useCallback(async () => {
    // TODO: Call API to save user's biometric status on server
    // Using real loading when request api
    setIsLoading(true);
    await checkAvailableBiometric();
    setIsLoading(false);
  }, [checkAvailableBiometric]);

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
