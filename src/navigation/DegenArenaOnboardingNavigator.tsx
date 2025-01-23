import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';
import { ParamListBase, useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { DegenArenaOnboardingStackParamList } from '@/interfaces';

// Screens
import {
  DegenArenaHeader,
  DegenArenaToCScreen,
  DegenArenaCreateUserScreen,
  DegenArenaReferralCodeScreen,
  DegenArenaWelcomeScreen,
} from '@/screens';
import { audioManager } from '@/configs';

const Stack = createNativeStackNavigator<DegenArenaOnboardingStackParamList>();

export const DegenArenaOnboardingNavigator = () => {
  const handleNavigateOut = (
    navigation: NativeStackNavigationProp<ParamListBase, string, undefined>,
  ) => {
    audioManager.stop();
    navigation.replace(SCREENS.BOTTOM_TAB, {
      screen: SCREENS.HOME,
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
    </Stack.Navigator>
  );
};
