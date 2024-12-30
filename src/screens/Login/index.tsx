import { SCREENS } from '@/constants';
import { AppStackScreenProps, CreateUserResponse } from '@/interfaces';
import { XStack, YStack } from 'tamagui';
import { Text } from '@/components';
import { MainLayout } from '@/layouts';
import { LoginWithEmail } from './LoginWithEmail';
import { LoginWithSocial } from './LoginWithSocial';
import { LoginWithExternalWallets } from './LoginWithExternalWallets';
import { LoginFooter } from './LoginFooter';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Logo } from '@/icons';

type LoginScreenProps = AppStackScreenProps<typeof SCREENS.LOGIN>;

export const LoginScreen = ({ navigation }: LoginScreenProps) => {
  const insets = useSafeAreaInsets();

  const handleLoginWithEmailSuccess = (data: CreateUserResponse) => {
    navigation.navigate(SCREENS.VERIFY_EMAIL_OTP, {
      ...data,
    });
  };

  return (
    <MainLayout paddingHorizontal="$6" paddingTop={insets.top + 24}>
      <YStack flex={1} alignItems="center">
        <Logo width="$9" height="$9" />
        <YStack marginTop="$4">
          <YStack
            gap="$2"
            paddingHorizontal="$10"
            alignItems="center"
            marginTop="$4"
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

            <LoginWithSocial />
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
