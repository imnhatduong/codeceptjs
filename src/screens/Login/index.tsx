import { SocialProvider } from '@dynamic-labs/client';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AndroidSoftInputModes,
  KeyboardController,
} from 'react-native-keyboard-controller';

// Constants
import { FAQ_ITEMS, SCREENS, STATUS_BAR_SPACE } from '@/constants';

// Components
import { YStack } from 'tamagui';
import { Text, AccordionList, FullscreenLoading } from '@/components';
import { MainLayout } from '@/layouts';
import { LoginWithEmail } from './LoginWithEmail';
import { LoginWithSocial } from './LoginWithSocial';
import { LoginFooter } from './LoginFooter';

// Icons
import { Logo } from '@/icons';

// Interfaces
import { AppStackScreenProps } from '@/interfaces';

// Logic
import { useLoginWithSocial } from '@/apis';
import { useAuth } from '@/hooks';
import { useCallback } from 'react';
import { dynamicClient } from '@/services';
import { useFocusEffect } from '@react-navigation/native';

type LoginScreenProps = AppStackScreenProps<typeof SCREENS.LOGIN>;

export const LoginScreen = ({ navigation }: LoginScreenProps) => {
  const insets = useSafeAreaInsets();
  const { onLoginSuccess } = useAuth();

  const {
    mutate,
    error: errorLoginWithSocial,
    isPending: isLoadingWithSocial,
  } = useLoginWithSocial();

  const handleLoginWithEmailSuccess = (email: string) => {
    navigation.navigate(SCREENS.VERIFY_EMAIL_OTP, {
      email,
    });
  };

  const handleLoginWithSocial = (provider: SocialProvider) => {
    mutate(provider);
  };

  // Listen whenever login with social success
  useFocusEffect(
    useCallback(() => {
      dynamicClient.auth.once('authSuccess', onLoginSuccess);
      KeyboardController.setInputMode(
        AndroidSoftInputModes.SOFT_INPUT_ADJUST_PAN,
      );

      return () => {
        dynamicClient.auth.off('authSuccess', onLoginSuccess);
        KeyboardController.setDefaultMode();
      };
    }, [onLoginSuccess]),
  );

  return (
    <>
      <MainLayout
        contentContainerStyle={{
          paddingHorizontal: '$6',
          paddingTop: insets.top + STATUS_BAR_SPACE,
        }}>
        <YStack flex={1} pb="$6" alignItems="center">
          <Logo width="$9" height="$9" />
          <YStack marginTop="$4">
            <YStack
              gap="$2"
              paddingHorizontal="$10"
              alignItems="center"
              marginBottom="$6">
              <Text weight="bold" size="extraLarge">
                Welcome!
              </Text>
              <Text textAlign="center" variant="secondary">
                Enter your email or connect a Web3 wallet to get started.
              </Text>
            </YStack>
            <YStack gap="$3">
              <LoginWithEmail onLoginSuccess={handleLoginWithEmailSuccess} />
              <LoginWithSocial onLogin={handleLoginWithSocial} />
              {errorLoginWithSocial && (
                <Text variant="error" size="small">
                  {errorLoginWithSocial}
                </Text>
              )}
            </YStack>
          </YStack>
        </YStack>
        <AccordionList items={FAQ_ITEMS} />
        <LoginFooter />
      </MainLayout>
      {isLoadingWithSocial && <FullscreenLoading />}
    </>
  );
};
