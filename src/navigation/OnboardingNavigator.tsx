import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Constants
import { SCREENS } from '@/constants';

// Components
import { OnboardingHeader } from '@/components';

// Interfaces
import { OnboardingStackParamList } from '@/interfaces';

// Screens
import {
  FundingScreen,
  MFAVerificationScreen,
  SetupAuthenticatorScreen,
  SetupBiometricScreen,
  SetupMFAScreen,
} from '@/screens';

// Navigators
import { DepositNavigator } from './DepositNavigator';

const Stack = createNativeStackNavigator<OnboardingStackParamList>();

const MfaNavigator: React.FC = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: true,
      header: OnboardingHeader,
    }}>
    <Stack.Screen name={SCREENS.SETUP_MFA} component={SetupMFAScreen} />
    <Stack.Screen
      name={SCREENS.SETUP_AUTHENTICATOR}
      component={SetupAuthenticatorScreen}
    />
    <Stack.Screen
      name={SCREENS.MFA_VERIFICATION}
      component={MFAVerificationScreen}
    />
  </Stack.Navigator>
);

export const OnboardingNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={SCREENS.MFA_STACK} component={MfaNavigator} />

      <Stack.Screen
        name={SCREENS.SETUP_BIOMETRIC}
        component={SetupBiometricScreen}
        options={{ headerShown: true, header: OnboardingHeader }}
      />
      <Stack.Screen name={SCREENS.DEPOSIT_STACK} component={DepositNavigator} />
    </Stack.Navigator>
  );
};
