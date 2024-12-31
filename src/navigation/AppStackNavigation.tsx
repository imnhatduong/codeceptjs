import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import {
  LoginScreen,
  RegisterScreen,
  WelcomeScreen,
  SetupMFAScreen,
  VerifyEmailOTPScreen,
  SetupAuthenticatorScreen,
  MFAVerificationScreen,
  DepositTokenSelectionScreen,
  SetupBiometricScreen,
  DepositTokenConnectWalletScreen,
  DepositTokenTransferScreen,
  DepositTokenSuccessScreen,
} from '@/screens';
import { BottomTabNavigation } from './BottomTabNavigation';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { AppStackParamList } from '@/interfaces';

// Components
import { YStack } from 'tamagui';
import { Logo } from '@/icons';

// Themes
import { colors } from '@/themes/colors';
import { useBootstrap } from '@/hooks/useBootstrap';

const AppStack = createNativeStackNavigator<AppStackParamList>();

const HeaderTitle = () => (
  <YStack justifyContent="center">
    <Logo />
  </YStack>
);

export const AppStackNavigation = () => {
  useBootstrap();

  return (
    <AppStack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        orientation: 'portrait_up',
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTitleAlign: 'center',
      }}>
      <AppStack.Screen name={SCREENS.WELCOME} component={WelcomeScreen} />

      <AppStack.Screen name={SCREENS.LOGIN} component={LoginScreen} />
      <AppStack.Screen name={SCREENS.REGISTER} component={RegisterScreen} />

      <AppStack.Screen
        name={SCREENS.VERIFY_EMAIL_OTP}
        component={VerifyEmailOTPScreen}
        options={{
          headerShown: true,
          headerTitle: HeaderTitle,
        }}
      />

      <AppStack.Screen
        name={SCREENS.SETUP_MFA}
        component={SetupMFAScreen}
        options={{
          headerShown: true,
          headerTitle: HeaderTitle,
        }}
      />
      <AppStack.Screen
        name={SCREENS.SETUP_AUTHENTICATOR}
        component={SetupAuthenticatorScreen}
        options={{
          headerShown: true,
          headerTitle: HeaderTitle,
        }}
      />
      <AppStack.Screen
        name={SCREENS.MFA_VERIFICATION}
        component={MFAVerificationScreen}
        options={{
          headerShown: true,
          headerTitle: HeaderTitle,
        }}
      />
      <AppStack.Screen
        name={SCREENS.DEPOSIT_TOKEN_SELECTION}
        component={DepositTokenSelectionScreen}
        options={{
          headerShown: true,
          headerTitle: HeaderTitle,
        }}
      />
      <AppStack.Screen
        name={SCREENS.DEPOSIT_TOKEN_WALLET_CONNECT}
        component={DepositTokenConnectWalletScreen}
        options={{
          headerShown: true,
          headerTitle: HeaderTitle,
        }}
      />
      <AppStack.Screen
        name={SCREENS.DEPOSIT_TOKEN_TRANSFER}
        component={DepositTokenTransferScreen}
        options={{
          headerShown: true,
          headerTitle: HeaderTitle,
        }}
      />
      <AppStack.Screen
        name={SCREENS.DEPOSIT_TOKEN_SUCCESS}
        component={DepositTokenSuccessScreen}
        options={{
          headerShown: false,
        }}
      />

      <AppStack.Screen
        name={SCREENS.SETUP_BIOMETRIC}
        component={SetupBiometricScreen}
        options={{
          headerShown: true,
          headerTitle: HeaderTitle,
        }}
      />
      {/* Bottom tab */}
      <AppStack.Screen name={SCREENS.ROOT} component={BottomTabNavigation} />
    </AppStack.Navigator>
  );
};
