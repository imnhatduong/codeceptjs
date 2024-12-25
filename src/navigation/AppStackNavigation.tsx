import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import {
  LoginScreen,
  HomeScreen,
  RegisterScreen,
  WelcomeScreen,
} from '@/screens';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { AppStackParamList } from '@/interfaces';

const AppStack = createNativeStackNavigator<AppStackParamList>();

export const AppStackNavigation = () => {
  return (
    <AppStack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        orientation: 'portrait_up',
      }}>
      <AppStack.Screen name={SCREENS.WELCOME} component={WelcomeScreen} />

      <AppStack.Screen name={SCREENS.LOGIN} component={LoginScreen} />
      <AppStack.Screen name={SCREENS.HOME} component={HomeScreen} />
      <AppStack.Screen name={SCREENS.REGISTER} component={RegisterScreen} />
    </AppStack.Navigator>
  );
};
