import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';
import { ArrowLeft, Search } from '@tamagui/lucide-icons';
import { ParamListBase, useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';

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
import { audioManager } from '@/configs';

const Stack = createNativeStackNavigator<DegenArenaStackParamList>();

export const DegenArenaNavigator = () => {
  const handleNavigateOut = (
    navigation: NativeStackNavigationProp<ParamListBase, string, undefined>,
    screens: string = SCREENS.BOTTOM_TAB,
  ) => {
    audioManager.stop();
    navigation.navigate(screens);
  };

  useFocusEffect(
    useCallback(() => {
      return () => {
        audioManager.stop();
      };
    }, []),
  );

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
              onClose={() => handleNavigateOut(navigation)}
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
            <DegenArenaHeader onClose={() => handleNavigateOut(navigation)} />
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
            <DegenArenaHeader onClose={() => handleNavigateOut(navigation)} />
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
            <DegenArenaHeader onClose={() => handleNavigateOut(navigation)} />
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
              onClose={() => handleNavigateOut(navigation)}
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
              onClose={() =>
                handleNavigateOut(navigation, SCREENS.DEGEN_ARENA_DASHBOARD)
              }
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
              onClose={() =>
                handleNavigateOut(navigation, SCREENS.DEGEN_ARENA_DASHBOARD)
              }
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
              onClose={() =>
                handleNavigateOut(navigation, SCREENS.DEGEN_ARENA_DASHBOARD)
              }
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
              onClose={() =>
                handleNavigateOut(navigation, SCREENS.DEGEN_ARENA_DASHBOARD)
              }
            />
          ),
          headerTransparent: true,
        }}
      />
    </Stack.Navigator>
  );
};
