import React from 'react';
import { Progress, Stack, XStack, YStack } from 'tamagui';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackHeaderProps } from '@react-navigation/native-stack';

// Constatns
import { SCREENS } from '@/constants';

// Icons
import { ArrowLeftIcon, Logo } from '@/icons';

const OnboardingStep = [
  SCREENS.VERIFY_EMAIL_OTP,
  SCREENS.SETUP_MFA,
  SCREENS.SETUP_AUTHENTICATOR,
  SCREENS.MFA_VERIFICATION,
  SCREENS.SETUP_BIOMETRIC,
  SCREENS.DEPOSIT_TOKEN_SELECTION,
  SCREENS.DEPOSIT_TOKEN_TRANSFER,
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

  // TODO: Update linear gradient
  return (
    <YStack paddingTop={insets.top} bg="$primary">
      <XStack
        justifyContent="space-between"
        alignItems="center"
        paddingHorizontal="$6"
        marginBottom="$4.5">
        <Stack onPress={navigation.goBack}>
          <ArrowLeftIcon />
        </Stack>
        <Logo />
        <Stack minWidth="$4"></Stack>
      </XStack>
      <Progress value={progress} backgroundColor="$black20" borderRadius="$0">
        <Progress.Indicator backgroundColor="#00FFD0" />
      </Progress>
    </YStack>
  );
};
