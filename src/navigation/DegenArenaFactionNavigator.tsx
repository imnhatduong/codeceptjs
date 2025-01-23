import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';
import { ArrowLeft } from '@tamagui/lucide-icons';
import { ParamListBase } from '@react-navigation/native';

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

const Stack = createNativeStackNavigator<DegenArenaFactionStackParamList>();

export const DegenArenaFactionNavigator = () => {
  const handleNavigateOut = (
    navigation: NativeStackNavigationProp<ParamListBase, string, undefined>,
  ) => {
    navigation.navigate(SCREENS.BOTTOM_TAB, {
      screen: SCREENS.DEGEN_ARENA,
    });
  };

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
