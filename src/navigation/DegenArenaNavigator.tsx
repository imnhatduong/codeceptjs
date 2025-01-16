import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ArrowLeft, Search } from '@tamagui/lucide-icons';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { DegenArenaStackParamList } from '@/interfaces';

// Screens
import {
  DegenArenaHeader,
  DegenArenaToCScreen,
  DegenArenaCreateUserScreen,
  DegenArenaReferralCodeScreen,
  DegenArenaDashboardScreen,
  DegenArenaFactionScreen,
  DegenArenaFactionSearchScreen,
  DegenArenaFactionJoinedScreen,
  DegenArenaWelcomeScreen,
  DegenArenaCurrentFactionScreen,
} from '@/screens';

const Stack = createNativeStackNavigator<DegenArenaStackParamList>();

export const DegenArenaNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={SCREENS.DEGEN_ARENA_WELCOME}
        component={DegenArenaWelcomeScreen}
        options={{
          headerShown: true,
          header: ({ navigation }) => (
            <DegenArenaHeader
              showCenter={false}
              onClose={() => navigation.navigate(SCREENS.BOTTOM_TAB)}
            />
          ),
          headerTransparent: true,
        }}
      />
      <Stack.Screen
        name={SCREENS.DEGEN_ARENA_TERMS_CONDITIONS}
        component={DegenArenaToCScreen}
        options={{
          headerShown: true,
          header: ({ navigation }) => (
            <DegenArenaHeader
              onClose={() => navigation.navigate(SCREENS.BOTTOM_TAB)}
            />
          ),
          headerTransparent: true,
        }}
      />
      <Stack.Screen
        name={SCREENS.DEGEN_ARENA_CREATE_USER}
        component={DegenArenaCreateUserScreen}
        options={{
          headerShown: true,
          header: ({ navigation }) => (
            <DegenArenaHeader
              onClose={() => navigation.navigate(SCREENS.BOTTOM_TAB)}
            />
          ),
          headerTransparent: true,
        }}
      />
      <Stack.Screen
        name={SCREENS.DEGEN_ARENA_REFERRAL_CODE}
        component={DegenArenaReferralCodeScreen}
        options={{
          headerShown: true,
          header: ({ navigation }) => (
            <DegenArenaHeader
              onClose={() => navigation.navigate(SCREENS.BOTTOM_TAB)}
            />
          ),
          headerTransparent: true,
        }}
      />
      <Stack.Screen
        name={SCREENS.DEGEN_ARENA_DASHBOARD}
        component={DegenArenaDashboardScreen}
        options={{
          headerShown: true,
          header: ({ navigation }) => (
            <DegenArenaHeader
              title="Degen Arena"
              iconLeft={<Search />}
              showBackground={true}
              onPressLeftIcon={() =>
                navigation.navigate(SCREENS.DEGEN_ARENA_FACTION_SEARCH)
              }
              onClose={() => navigation.navigate(SCREENS.BOTTOM_TAB)}
            />
          ),
          headerTransparent: true,
        }}
      />
      <Stack.Screen
        name={SCREENS.DEGEN_ARENA_FACTION}
        component={DegenArenaFactionScreen}
        options={{
          headerShown: true,
          header: ({ navigation }) => (
            <DegenArenaHeader
              title="Faction"
              iconLeftWrapper
              iconLeft={<ArrowLeft size={16} />}
              onPressLeftIcon={() => navigation.goBack()}
              onClose={() => navigation.navigate(SCREENS.DEGEN_ARENA_DASHBOARD)}
            />
          ),
          headerTransparent: true,
        }}
      />
      <Stack.Screen
        name={SCREENS.DEGEN_ARENA_FACTION_SEARCH}
        component={DegenArenaFactionSearchScreen}
        options={{
          headerShown: true,
          header: ({ navigation }) => (
            <DegenArenaHeader
              title="Faction"
              iconLeftWrapper
              iconLeft={<ArrowLeft size={16} />}
              onPressLeftIcon={() => navigation.goBack()}
              onClose={() => navigation.navigate(SCREENS.DEGEN_ARENA_DASHBOARD)}
            />
          ),
          headerTransparent: true,
        }}
      />
      <Stack.Screen
        name={SCREENS.DEGEN_ARENA_FACTION_JOINED}
        component={DegenArenaFactionJoinedScreen}
        options={{
          headerShown: true,
          header: ({ navigation }) => (
            <DegenArenaHeader
              title="Faction"
              onClose={() => navigation.navigate(SCREENS.DEGEN_ARENA_DASHBOARD)}
            />
          ),
          headerTransparent: true,
        }}
      />
      <Stack.Screen
        name={SCREENS.DEGEN_ARENA_CURRENT_FACTION}
        component={DegenArenaCurrentFactionScreen}
        options={{
          headerShown: true,
          header: ({ navigation }) => (
            <DegenArenaHeader
              title="Faction"
              onClose={() => navigation.navigate(SCREENS.DEGEN_ARENA_DASHBOARD)}
            />
          ),
          headerTransparent: true,
        }}
      />
    </Stack.Navigator>
  );
};
