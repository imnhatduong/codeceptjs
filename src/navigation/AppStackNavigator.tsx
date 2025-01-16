import { useShallow } from 'zustand/react/shallow';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import { WelcomeScreen, LoginScreen, VerifyEmailOTPScreen } from '@/screens';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { AppStackParamList, RootStackParamList } from '@/interfaces';

// Components
import { BaseHeader } from '@/components';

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
  const [isAuthenticated, isOnboarding] = useAuthStore(
    useShallow(state => [state.isAuthenticated, state.isOnboarding]),
  );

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
        contentStyle: { backgroundColor: colors.primary },
      }}>
      {!isAuthenticated ? (
        <RootStack.Group>
          <RootStack.Screen name={SCREENS.LOGIN} component={LoginScreen} />
          <RootStack.Screen
            name={SCREENS.VERIFY_EMAIL_OTP}
            component={VerifyEmailOTPScreen}
            options={{
              headerShown: true,
              header: BaseHeader,
            }}
          />
        </RootStack.Group>
      ) : (
        <RootStack.Group>
          {isOnboarding ? (
            <RootStack.Screen
              name={SCREENS.ONBOARDING_STACK}
              component={OnboardingNavigator}
            />
          ) : (
            <RootStack.Screen
              name={SCREENS.DASHBOARD_STACK}
              component={DashboardNavigator}
            />
          )}
        </RootStack.Group>
      )}
    </RootStack.Navigator>
  );
};

export const AppStackNavigation = () => {
  useBootstrap();

  return (
    <AppStack.Navigator
      initialRouteName={SCREENS.WELCOME}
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
      <AppStack.Screen
        name={SCREENS.ROOT_STACK}
        component={RootStackNavigator}
      />
    </AppStack.Navigator>
  );
};
