import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { DashboardStackParamList } from '@/interfaces';

// Navigation
import { WalletsScreen } from '@/screens';
import { AssetNavigator } from './AssetNavigator';
import { BottomTabNavigation } from './BottomTabNavigator';
import { DepositNavigator } from './DepositNavigator';
import { SwapNavigator } from './SwapNavigator';

const Stack = createNativeStackNavigator<DashboardStackParamList>();

export const DashboardNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name={SCREENS.BOTTOM_TAB} component={BottomTabNavigation} />
      <Stack.Screen name={SCREENS.DEPOSIT_STACK} component={DepositNavigator} />
      <Stack.Screen name={SCREENS.ASSET_STACK} component={AssetNavigator} />
      <Stack.Screen name={SCREENS.WALLETS} component={WalletsScreen} />
      <Stack.Screen name={SCREENS.SWAP_STACK} component={SwapNavigator} />
    </Stack.Navigator>
  );
};
