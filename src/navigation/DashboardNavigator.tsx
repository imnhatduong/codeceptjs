import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { DashboardStackParamList } from '@/interfaces';

// Navigation
import { BottomTabNavigation } from './BottomTabNavigator';
import { DepositNavigator } from './DepositNavigator';
import { AssetNavigator } from './AssetNavigator';
import { SwapTokensScreen, WalletsScreen } from '@/screens';
import { DashboardHeader } from '@/components';

const Stack = createNativeStackNavigator<DashboardStackParamList>();

const DefaultHeader = (props: any) => (
  <DashboardHeader {...props} haveBack={false} />
);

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
      <Stack.Screen
        name={SCREENS.SWAP}
        component={SwapTokensScreen}
        options={{
          headerShown: true,
          header: DefaultHeader,
        }}
      />
      <Stack.Screen name={SCREENS.ASSET_STACK} component={AssetNavigator} />
    </Stack.Navigator>
  );
};
