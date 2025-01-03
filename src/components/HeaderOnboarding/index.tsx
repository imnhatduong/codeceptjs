import { useMemo } from 'react';
import { Progress, Stack, XStack, YStack } from 'tamagui';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackHeaderProps } from '@react-navigation/native-stack';

// Constants
import { SCREENS } from '@/constants';

// Icons
import { ArrowLeftIcon, Logo } from '@/icons';
import { Button } from '@/components/Button';

// Logic
import { useAuthStore } from '@/stores';
import { getOnboardingProgress } from '@/utils';

const DISABLE_BACK_BUTTON = [
  SCREENS.SETUP_MFA,
  SCREENS.SETUP_BIOMETRIC,
  SCREENS.DEPOSIT_TOKEN_SELECTION,
];

const SHOW_SKIP_BUTTON = [
  SCREENS.DEPOSIT_TOKEN_SELECTION,
  SCREENS.DEPOSIT_TOKEN_TRANSFER,
  SCREENS.DEPOSIT_TOKEN_WALLET_CONNECT,
];

export const HeaderOnboarding = (props: NativeStackHeaderProps) => {
  const insets = useSafeAreaInsets();
  const { setIsOnboarding } = useAuthStore();

  const { route, navigation } = props;

  const disableBackButton = DISABLE_BACK_BUTTON.includes(
    route?.name as (typeof DISABLE_BACK_BUTTON)[number],
  );

  const hasSkipButton = SHOW_SKIP_BUTTON.includes(
    route?.name as (typeof SHOW_SKIP_BUTTON)[number],
  );

  const handleSkip = () => {
    if (hasSkipButton) {
      setIsOnboarding(false);
    }
  };

  const progress = useMemo(
    () => getOnboardingProgress(route?.name),
    [route?.name],
  );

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
