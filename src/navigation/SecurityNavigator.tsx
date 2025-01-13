import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { SecurityStackParamList } from '@/interfaces';

// Screens
import { SecuritySettingScreen } from '@/screens';

const Stack = createNativeStackNavigator<SecurityStackParamList>();

export const SecurityNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name={SCREENS.SECURITY} component={SecuritySettingScreen} />
  </Stack.Navigator>
);
