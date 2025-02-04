import { YStack } from 'tamagui';
import { Faction } from '@defi-app/sdk';

// Components
import { MainLayout } from '@/layouts';
import { DegenArenaDashboardBanner } from './DegenArenaDashboardBanner';
import { DegenArenaUserInfo } from './DegenArenaUserInfo';
import { DegenArenaLeaderboard } from './DegenArenaLeaderboard';

// Interfaces
import { BottomTabScreenNavigationProps } from '@/interfaces';

// SCREENS
import { SCREENS } from '@/constants';
import { isAndroid } from '@/utils';
import { useFocusEffect } from '@react-navigation/native';
import { audioManager } from '@/configs';
import { useCallback } from 'react';
import { BackHandler } from 'react-native';
import { DegenArenaSoundWrapper } from '../DegenArenaSoundWrapper';

type DegenArenaDashboardScreenProps = BottomTabScreenNavigationProps<
  typeof SCREENS.DEGEN_ARENA
>;

export const DegenArenaDashboardScreen = ({
  navigation,
}: DegenArenaDashboardScreenProps) => {
  const handleJoinFaction = () => {
    navigation.navigate(SCREENS.FACTION_STACK, {
      screen: SCREENS.DEGEN_ARENA_FACTION_SEARCH,
    });
  };

  const handleViewCurrentFaction = () => {
    navigation.navigate(SCREENS.FACTION_STACK, {
      screen: SCREENS.DEGEN_ARENA_CURRENT_FACTION,
    });
  };

  const handleNavigateFaction = (faction: Faction) => {
    navigation.navigate(SCREENS.FACTION_STACK, {
      screen: SCREENS.DEGEN_ARENA_FACTION,
      params: faction,
    });
  };

  useFocusEffect(
    useCallback(() => {
      if (!isAndroid) {
        return;
      }

      const onBackPress = () => {
        audioManager.stop();
        return false; // Allow default back behavior
      };

      BackHandler.addEventListener('hardwareBackPress', onBackPress);

      return () => {
        BackHandler.removeEventListener('hardwareBackPress', onBackPress);
      };
    }, []),
  );

  return (
    <DegenArenaSoundWrapper isPlaying={true}>
      <MainLayout
        contentContainerStyle={{
          px: '$6',
          gap: '$8',
        }}>
        <YStack
          width="$full"
          borderWidth="$px"
          borderColor="$green35"
          borderRadius="$5"
          backgroundColor="$green60"
          shadowColor="black"
          shadowOffset={{ width: 0, height: 3 }}
          shadowOpacity={0.5}
          shadowRadius={1}>
          <DegenArenaDashboardBanner />
          <DegenArenaUserInfo
            onJoinFaction={handleJoinFaction}
            onViewCurrentFaction={handleViewCurrentFaction}
          />
        </YStack>

        <DegenArenaLeaderboard onViewFaction={handleNavigateFaction} />
      </MainLayout>
    </DegenArenaSoundWrapper>
  );
};
