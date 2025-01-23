import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';
import { ArrowLeft } from '@tamagui/lucide-icons';
import { ParamListBase, useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { DegenArenaFactionStackParamList } from '@/interfaces';

// Screens
import {
  DegenArenaHeader,
  DegenArenaFactionScreen,
  DegenArenaFactionSearchScreen,
  DegenArenaFactionJoinedScreen,
  DegenArenaCurrentFactionScreen,
} from '@/screens';
import { audioManager } from '@/configs';

const Stack = createNativeStackNavigator<DegenArenaFactionStackParamList>();

export const DegenArenaFactionNavigator = () => {
  const handleNavigateOut = (
    navigation: NativeStackNavigationProp<ParamListBase, string, undefined>,
  ) => {
    audioManager.stop();
    navigation.navigate(SCREENS.BOTTOM_TAB, {
      screen: SCREENS.DEGEN_ARENA,
    });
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
              onClose={() => handleNavigateOut(navigation)}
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
              onClose={() => handleNavigateOut(navigation)}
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
              onClose={() => handleNavigateOut(navigation)}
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
              onClose={() => handleNavigateOut(navigation)}
            />
          ),
          headerTransparent: true,
        }}
      />
    </Stack.Navigator>
  );
};
