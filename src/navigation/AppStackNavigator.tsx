import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import { WelcomeScreen, LoginScreen, VerifyEmailOTPScreen } from '@/screens';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { AppStackParamList, RootStackParamList } from '@/interfaces';

// Components
import { HeaderOnboarding } from '@/components';

// Themes
import { colors } from '@/themes/colors';

// Hooks
import { useBootstrap } from '@/hooks/useBootstrap';

// Store
import { useAuthStore } from '@/stores';

// Navigators
import { OnboardingNavigator } from './OnboardingNavigator';
import { DashboardNavigator } from './DashboardNavigator';

const AppStack = createNativeStackNavigator<AppStackParamList>();

const RootStack = createNativeStackNavigator<RootStackParamList>();

export const RootStackNavigator = () => {
  return (
    <RootStack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        orientation: 'portrait_up',
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTitleAlign: 'center',
      }}>
      <RootStack.Screen
        name={SCREENS.ONBOARDING_STACK}
        component={OnboardingNavigator}
      />
      <RootStack.Screen
        name={SCREENS.DASHBOARD_STACK}
        component={DashboardNavigator}
      />
    </RootStack.Navigator>
  );
};

export const AppStackNavigation = () => {
  useBootstrap();
  const { isAuthenticated } = useAuthStore();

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
      {!isAuthenticated && (
        <AppStack.Group>
          <AppStack.Screen name={SCREENS.WELCOME} component={WelcomeScreen} />
          <AppStack.Screen name={SCREENS.LOGIN} component={LoginScreen} />
          <AppStack.Screen
            name={SCREENS.VERIFY_EMAIL_OTP}
            component={VerifyEmailOTPScreen}
            options={{
              headerShown: true,
              header: HeaderOnboarding,
            }}
          />
        </AppStack.Group>
      )}
      <AppStack.Screen
        name={SCREENS.ROOT_STACK}
        component={RootStackNavigator}
      />
    </AppStack.Navigator>
  );
};
