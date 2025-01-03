import { Progress, Stack, XStack, YStack } from 'tamagui';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackHeaderProps } from '@react-navigation/native-stack';

// Constants
import { SCREENS } from '@/constants';

// Icons
import { ArrowLeftIcon, Logo } from '@/icons';
import { Button } from '@/components/Button';
import { useAuthStore } from '@/stores';

const OnboardingStep: string[][] = [
  [SCREENS.SETUP_MFA, SCREENS.SETUP_AUTHENTICATOR, SCREENS.MFA_VERIFICATION],
  [SCREENS.SETUP_BIOMETRIC],
  [SCREENS.DEPOSIT_STACK],
];

const DISABLE_BACK_BUTTON = [SCREENS.SETUP_MFA, SCREENS.SETUP_BIOMETRIC];

export const HeaderOnboarding = (props: NativeStackHeaderProps) => {
  const insets = useSafeAreaInsets();
  const { setIsOnboarding } = useAuthStore();
  const { route, navigation } = props;

  const currentStepIndex = OnboardingStep.findIndex(step =>
    step.includes(route?.name as string),
  );
  const currentIndex = currentStepIndex !== -1 ? currentStepIndex : 0;

  // Calculate progress and convert to integer
  const progress = Math.round((currentIndex * 100) / OnboardingStep.length);

  const disableBackButton = DISABLE_BACK_BUTTON.includes(
    route?.name as (typeof DISABLE_BACK_BUTTON)[number],
  );

  const hasSkipButton = route?.name === SCREENS.DEPOSIT_STACK;

  const handleSkip = () => {
    if (hasSkipButton) {
      setIsOnboarding(false);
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
