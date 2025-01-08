import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { SwapStackParamList } from '@/interfaces';

// Screens
import { DashboardHeader } from '@/components';
import { SwapTokensScreen, SwapInProgressScreen } from '@/screens';

const Stack = createNativeStackNavigator<SwapStackParamList>();

const SwapHeader = (props: any) => (
  <DashboardHeader {...props} title="Swap" hasBack={false} hasCloseIcon />
);

export const SwapNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: true, header: SwapHeader }}>
      <Stack.Screen name={SCREENS.SWAP_TOKEN} component={SwapTokensScreen} />
      <Stack.Screen
        name={SCREENS.SWAP_IN_PROGRESS}
        component={SwapInProgressScreen}
      />
    </Stack.Navigator>
  );
};
