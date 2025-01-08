import { SCREENS } from '@/constants';

const ONBOARDING_STEPS: string[][] = [
  [SCREENS.SETUP_MFA, SCREENS.SETUP_AUTHENTICATOR, SCREENS.MFA_VERIFICATION],
  [SCREENS.SETUP_BIOMETRIC],
  [
    SCREENS.FUNDING,
    SCREENS.DEPOSIT_STACK,
    SCREENS.DEPOSIT_TOKEN_SELECTION,
    SCREENS.DEPOSIT_TOKEN_WALLET_CONNECT,
    SCREENS.DEPOSIT_TOKEN_TRANSFER,
  ],
];

export const getOnboardingProgress = (routeName: string) => {
  const currentStepIndex = ONBOARDING_STEPS.findIndex(step =>
    step.includes(routeName),
  );

  const currentIndex = currentStepIndex !== -1 ? currentStepIndex : 0;

  // Calculate progress and convert to integer
  return Math.round(((currentIndex + 1) * 100) / ONBOARDING_STEPS.length);
};
