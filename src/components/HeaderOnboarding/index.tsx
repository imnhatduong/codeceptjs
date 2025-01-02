import { Progress, Stack, XStack, YStack } from 'tamagui';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackHeaderProps } from '@react-navigation/native-stack';

// Constants
import { SCREENS } from '@/constants';

// Icons
import { ArrowLeftIcon, Logo } from '@/icons';
import { Button } from '@/components/Button';

const OnboardingStep = [
  SCREENS.VERIFY_EMAIL_OTP,
  SCREENS.SETUP_MFA,
  SCREENS.SETUP_AUTHENTICATOR,
  SCREENS.MFA_VERIFICATION,
  SCREENS.SETUP_BIOMETRIC,
  SCREENS.DEPOSIT_TOKEN_SELECTION,
  SCREENS.DEPOSIT_TOKEN_WALLET_CONNECT,
  SCREENS.DEPOSIT_TOKEN_TRANSFER,
];

const DISABLE_BACK_BUTTON = [
  SCREENS.VERIFY_EMAIL_OTP,
  SCREENS.SETUP_MFA,
  SCREENS.SETUP_AUTHENTICATOR,
  SCREENS.DEPOSIT_TOKEN_SELECTION,
  SCREENS.SETUP_BIOMETRIC,
];

export const HeaderOnboarding = (props: NativeStackHeaderProps) => {
  const insets = useSafeAreaInsets();
  const { route, navigation } = props;

  const currentIndex =
    OnboardingStep.indexOf(route?.name as (typeof OnboardingStep)[number]) || 0;

  // Calculate progress and convert to integer
  const progress = Math.round(
    ((currentIndex + 1) * 100) / OnboardingStep.length,
  );

  const disableBackButton = DISABLE_BACK_BUTTON.includes(
    route?.name as (typeof DISABLE_BACK_BUTTON)[number],
  );

  const hasSkipButton =
    route?.name === SCREENS.DEPOSIT_TOKEN_SELECTION ||
    route?.name === SCREENS.DEPOSIT_TOKEN_WALLET_CONNECT ||
    route?.name === SCREENS.DEPOSIT_TOKEN_TRANSFER;

  const handleSkip = () => {
    if (hasSkipButton) {
      navigation.replace(SCREENS.HOME);
    }
  };

  // TODO: Update linear gradient
  return (
    <YStack paddingTop={insets.top} bg="$primary">
      <XStack
        justifyContent="space-between"
        alignItems="center"
        paddingHorizontal="$6"
        marginBottom="$4.5">
        <Stack minWidth="$4">
          {!disableBackButton && (
            <Stack onPress={navigation.goBack}>
              <ArrowLeftIcon />
            </Stack>
          )}
        </Stack>
        <Logo />
        <Stack minWidth="$4">
          {hasSkipButton && (
            <Button
              onPress={handleSkip}
              variant="ghost"
              fit={true}
              textStyle={{ color: '$white20', fontSize: '$3.5' }}>
              Skip
            </Button>
          )}
        </Stack>
      </XStack>
      <Progress value={progress} backgroundColor="$black20" borderRadius="$0">
        <Progress.Indicator backgroundColor="#00FFD0" />
      </Progress>
    </YStack>
  );
};
