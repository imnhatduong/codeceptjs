import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { DepositStackParamList } from '@/interfaces';

// Screens
import {
  DepositTokenConnectWalletScreen,
  DepositTokenSelectionScreen,
  DepositTokenSuccessScreen,
  DepositTokenTransferScreen,
  FundingScreen,
} from '@/screens';
import { DashboardHeader, OnboardingHeader } from '@/components';
import { useAuthStore } from '@/stores';

const Stack = createNativeStackNavigator<DepositStackParamList>();

export const DepositNavigator = () => {
  const { isOnboarding } = useAuthStore();
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        header: props =>
          isOnboarding ? (
            <OnboardingHeader {...props} />
          ) : (
            <DashboardHeader {...props} title="Deposit" />
          ),
      }}>
      {isOnboarding && (
        <Stack.Screen name={SCREENS.FUNDING} component={FundingScreen} />
      )}
      <Stack.Screen
        name={SCREENS.DEPOSIT_TOKEN_SELECTION}
        component={DepositTokenSelectionScreen}
      />
      <Stack.Screen
        name={SCREENS.DEPOSIT_TOKEN_WALLET_CONNECT}
        component={DepositTokenConnectWalletScreen}
      />
      <Stack.Screen
        name={SCREENS.DEPOSIT_TOKEN_TRANSFER}
        component={DepositTokenTransferScreen}
      />
      <Stack.Screen
        name={SCREENS.DEPOSIT_TOKEN_SUCCESS}
        component={DepositTokenSuccessScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
