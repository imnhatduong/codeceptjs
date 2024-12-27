import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import {
  LoginScreen,
  HomeScreen,
  RegisterScreen,
  WelcomeScreen,
  SetupMFAScreen,
  VerifyEmailOTPScreen,
} from '@/screens';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { AppStackParamList } from '@/interfaces';

// Components
import { YStack } from 'tamagui';
import { Logo } from '@/icons';

// Themes
import { colors } from '@/themes/colors';

const AppStack = createNativeStackNavigator<AppStackParamList>();

const HeaderTitle = () => (
  <YStack justifyContent="center">
    <Logo />
  </YStack>
);

export const AppStackNavigation = () => {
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
      <AppStack.Screen name={SCREENS.HOME} component={HomeScreen} />
      <AppStack.Screen name={SCREENS.REGISTER} component={RegisterScreen} />

      {/* Onboarding screens */}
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
    </AppStack.Navigator>
  );
};
