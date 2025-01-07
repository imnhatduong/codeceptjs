import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { DashboardStackParamList } from '@/interfaces';

// Navigation
import { BottomTabNavigation } from './BottomTabNavigator';
import { DepositNavigator } from './DepositNavigator';
import { AssetNavigator } from './AssetNavigator';
import { SwapTokensScreen } from '@/screens';

import { colors } from '@/themes/colors';

const Stack = createNativeStackNavigator<DashboardStackParamList>();

export const DashboardNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTitleStyle: { color: 'white' },
        headerBackVisible: false,
      }}>
      <Stack.Screen
        options={{ headerShown: false }}
        name={SCREENS.BOTTOM_TAB}
        component={BottomTabNavigation}
      />
      <Stack.Screen name={SCREENS.DEPOSIT_STACK} component={DepositNavigator} />
      <Stack.Screen
        name={SCREENS.ASSET_STACK}
        component={AssetNavigator}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={SCREENS.SWAP}
        component={SwapTokensScreen}
        options={{
          headerShown: true,
        }}
      />
    </Stack.Navigator>
  );
};
