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
import { DegenArenaFactionNavigator } from './DegenArenaFactionNavigator';

import {
  AccountDetailsScreen,
  SecuritySettingScreen,
  SetupBiometricScreen,
  WalletsScreen,
  ReferralCodeModal,
} from '@/screens';
import { DashboardHeader } from '@/components';
import { MfaNavigator } from '@/navigation/MfaNavigator';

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
            <DashboardHeader
              {...props}
              title="Account Details"
              headerStyle={{ bg: '$green60' }}
            />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.SECURITY}
        component={SecuritySettingScreen}
        options={{
          headerShown: true,
          header: props => (
            <DashboardHeader
              {...props}
              title="Security"
              onGoBack={() => {
                const routes = props.navigation.getState().routes;
                const currentRouteIndex = routes.length - 1;
                const previousRoute = routes[currentRouteIndex - 1];
                const currentRoute = routes[currentRouteIndex];

                if (
                  currentRoute?.name === previousRoute?.name ||
                  previousRoute?.name === SCREENS.MFA_STACK
                ) {
                  props.navigation.navigate(SCREENS.BOTTOM_TAB, {
                    screen: SCREENS.SETTINGS,
                  });
                } else {
                  props.navigation.goBack();
                }
              }}
              headerStyle={{ bg: '$green60' }}
            />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.MFA_STACK}
        component={MfaNavigator}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={SCREENS.SETUP_BIOMETRIC}
        component={SetupBiometricScreen}
        options={{
          headerShown: true,
          header: props => (
            <DashboardHeader
              {...props}
              title="Security"
              headerStyle={{ bg: '$green60' }}
            />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.FACTION_STACK}
        component={DegenArenaFactionNavigator}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={SCREENS.REFERRAL_CODE_MODAL}
        component={ReferralCodeModal}
        options={{
          headerShown: false,
          presentation: 'transparentModal',
          animation: 'slide_from_bottom',
        }}
      />
    </Stack.Navigator>
  );
};
