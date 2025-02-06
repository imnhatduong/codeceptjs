import { useMemo } from 'react';
import { Stack, XStack, YStack } from 'tamagui';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackHeaderProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'tamagui/linear-gradient';

// Constants
import { SCREENS, STATUS_BAR_SPACE } from '@/constants';

// Icons
import { ArrowLeft } from '@tamagui/lucide-icons';
import { Logo } from '@/icons';
import { Button } from '@/components/Button';

// Logic
import { useAuthStore } from '@/stores';
import { getOnboardingProgress } from '@/utils';

const DISABLE_BACK_BUTTON = [
  SCREENS.SETUP_MFA,
  SCREENS.SETUP_BIOMETRIC,
  SCREENS.FUNDING,
];

const SHOW_SKIP_BUTTON = [
  SCREENS.FUNDING,
  SCREENS.DEPOSIT_TOKEN_SELECTION,
  SCREENS.DEPOSIT_TOKEN_TRANSFER,
  SCREENS.DEPOSIT_TOKEN_WALLET_CONNECT,
];

export const OnboardingHeader = (props: NativeStackHeaderProps) => {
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

  return (
    <YStack paddingTop={insets.top + STATUS_BAR_SPACE} bg="$primary">
      <XStack
        justifyContent="space-between"
        alignItems="center"
        paddingHorizontal="$6"
        marginBottom="$4.5">
        <Stack minWidth="$4">
          {!disableBackButton && (
            <Stack onPress={navigation.goBack} testID="back-button">
              <ArrowLeft size={24} />
            </Stack>
          )}
        </Stack>
        <Logo />
        <YStack minWidth="$4">
          {hasSkipButton && (
            <Button
              onPress={handleSkip}
              variant="ghost"
              h="$6"
              fit={true}
              textStyle={{ color: '$white20', fontSize: '$3.5' }}
              testID="skip-button">
              Skip
            </Button>
          )}
        </YStack>
      </XStack>

      <Stack height="$2" bg="$black20" borderRadius="$0" testID="progress-bar">
        <LinearGradient
          width={`${progress}%`}
          height="$2"
          borderTopRightRadius="$4"
          borderBottomRightRadius="$4"
          colors={['rgb(32, 223, 124)', 'rgb(0, 255, 208)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        />
        {progress > 0 && (
          <LinearGradient
            position="absolute"
            zIndex={100}
            left={`${progress}%`}
            width={70}
            transform={[{ translateX: '-50%' }]}
            height="$2"
            colors={[
              'rgba(0, 255, 208, 0.8)',
              'rgba(0, 255, 208, 0.4)',
              'rgba(0, 0, 0, 0)',
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          />
        )}
      </Stack>
    </YStack>
  );
};
