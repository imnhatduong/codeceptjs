import {
  createNativeStackNavigator,
  NativeStackHeaderProps,
} from '@react-navigation/native-stack';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { WithdrawStackParamList } from '@/interfaces';

// Screens
import { DashboardHeader } from '@/components';
import {
  WithdrawAssetSelection,
  WithdrawDestination,
  WithdrawComplete,
  WithdrawInProgressScreen,
} from '@/screens';

const Stack = createNativeStackNavigator<WithdrawStackParamList>();

const WithdrawHeader = (props: NativeStackHeaderProps) => (
  <DashboardHeader {...props} title="Withdraw" hasCloseIcon />
);

export const WithdrawNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: true, header: WithdrawHeader }}>
      <Stack.Screen
        name={SCREENS.WITHDRAW_ASSET_SELECTION}
        component={WithdrawAssetSelection}
      />
      <Stack.Screen
        name={SCREENS.WITHDRAW_DESTINATION}
        component={WithdrawDestination}
      />
      <Stack.Screen
        name={SCREENS.WITHDRAW_IN_PROGRESS}
        component={WithdrawInProgressScreen}
      />
      <Stack.Screen
        name={SCREENS.WITHDRAW_COMPLETE}
        component={WithdrawComplete}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
