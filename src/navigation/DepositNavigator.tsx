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
} from '@/screens';

const Stack = createNativeStackNavigator<DepositStackParamList>();

export const DepositNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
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
      />
    </Stack.Navigator>
  );
};
