import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { DashboardStackParamList } from '@/interfaces';

// Navigation
import { AssetNavigator } from './AssetNavigator';
import { BottomTabNavigation } from './BottomTabNavigator';
import { DepositNavigator } from './DepositNavigator';
import { SwapNavigator } from './SwapNavigator';
import { WithdrawNavigator } from './WithdrawNavigator';
import { SecurityNavigator } from './SecurityNavigator';
import { DegenArenaNavigator } from './DegenArenaNavigator';

import { AccountDetailsScreen, WalletsScreen } from '@/screens';
import { DashboardHeader } from '@/components';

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
      <Stack.Screen name={SCREENS.SWAP_STACK} component={SwapNavigator} />
      <Stack.Screen
        name={SCREENS.WITHDRAW_STACK}
        component={WithdrawNavigator}
      />
      <Stack.Screen
        name={SCREENS.DEGEN_ARENA_STACK}
        component={DegenArenaNavigator}
      />

      {/* SETTINGS GROUP */}
      <Stack.Screen
        name={SCREENS.WALLETS}
        component={WalletsScreen}
        options={{
          headerShown: true,
          header: props => (
            <DashboardHeader
              {...props}
              title="Wallets"
              headerStyle={{ bg: '$green60' }}
            />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.ACCOUNT_DETAILS}
        component={AccountDetailsScreen}
        options={{
          headerShown: true,
          header: props => (
            <DashboardHeader {...props} title="Account Details" />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.SECURITY_STACK}
        component={SecurityNavigator}
        options={{
          headerShown: true,
          header: props => <DashboardHeader {...props} title="Security" />,
        }}
      />
    </Stack.Navigator>
  );
};
