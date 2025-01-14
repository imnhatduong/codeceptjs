import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { DegenArenaStackParamList } from '@/interfaces';

// Screens
import {
  DegenArenaToCScreen,
  DegenArenaCreateUserScreen,
  DegenArenaReferralCodeScreen,
  DegenArenaDashboardScreen,
  DegenArenaFactionScreen,
  DegenArenaFactionSearchScreen,
  DegenArenaFactionJoinedScreen,
} from '@/screens';

const Stack = createNativeStackNavigator<DegenArenaStackParamList>();

export const DegenArenaNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={SCREENS.DEGEN_ARENA_TERMS_CONDITIONS}
        component={DegenArenaToCScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SCREENS.DEGEN_ARENA_CREATE_USER}
        component={DegenArenaCreateUserScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SCREENS.DEGEN_ARENA_REFERRAL_CODE}
        component={DegenArenaReferralCodeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SCREENS.DEGEN_ARENA_DASHBOARD}
        component={DegenArenaDashboardScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SCREENS.DEGEN_ARENA_FACTION}
        component={DegenArenaFactionScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SCREENS.DEGEN_ARENA_FACTION_SEARCH}
        component={DegenArenaFactionSearchScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SCREENS.DEGEN_ARENA_FACTION_JOINED}
        component={DegenArenaFactionJoinedScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
