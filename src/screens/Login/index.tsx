import { SocialProvider } from '@dynamic-labs/client';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { AppStackScreenProps } from '@/interfaces';

// Logic
import { useLoginWithSocial } from '@/apis';
import { useAuth } from '@/hooks';

// Components
import { XStack, YStack } from 'tamagui';
import { Text } from '@/components';
import { MainLayout } from '@/layouts';
import { LoginWithEmail } from './LoginWithEmail';
import { LoginWithSocial } from './LoginWithSocial';
import { LoginWithExternalWallets } from './LoginWithExternalWallets';
import { LoginFooter } from './LoginFooter';
import { Logo } from '@/icons';
import { useDynamic } from '@/services/dynamic/client';

type LoginScreenProps = AppStackScreenProps<typeof SCREENS.LOGIN>;

export const LoginScreen = ({ navigation }: LoginScreenProps) => {
  const insets = useSafeAreaInsets();
  const { onLoginSuccess } = useAuth();
  const { auth } = useDynamic();

  const handleLoginWithSocialSuccess = () => {
    onLoginSuccess();

    if (auth.authenticatedUser?.newUser) {
      return navigation.navigate(SCREENS.ROOT_STACK, {
        screen: SCREENS.ONBOARDING_STACK,
      });
    }

    navigation.navigate(SCREENS.ROOT_STACK, {
      screen: SCREENS.DASHBOARD_STACK,
    });
  };

  const { mutate } = useLoginWithSocial(handleLoginWithSocialSuccess);

  const handleLoginWithEmailSuccess = (email: string) => {
    navigation.navigate(SCREENS.VERIFY_EMAIL_OTP, {
      email,
    });
  };

  const handleLoginWithSocial = (provider: SocialProvider) => {
    mutate(provider);
  };

  return (
    <MainLayout
      contentContainerStyle={{
        paddingHorizontal: '$6',
        paddingTop: insets.top + 24,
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
          </YStack>

          <XStack alignItems="center" gap="$6" marginVertical="$6">
            <YStack flex={1} height={1} backgroundColor="$borderPrimary" />
            <Text weight="medium" size="small" variant="secondary">
              OR
            </Text>
            <YStack flex={1} height={1} backgroundColor="$borderPrimary" />
          </XStack>

          <LoginWithExternalWallets />
        </YStack>
      </YStack>

      <LoginFooter />
    </MainLayout>
  );
};
