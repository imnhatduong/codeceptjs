import { Stack, YStack } from 'tamagui';
import { Faction } from '@defi-app/sdk';
import { Volume2, VolumeOff } from '@tamagui/lucide-icons';

// Components
import { MainLayout } from '@/layouts';
import { DegenArenaDashboardBanner } from './DegenArenaDashboardBanner';
import { DegenArenaUserInfo } from './DegenArenaUserInfo';
import { DegenArenaLeaderboard } from './DegenArenaLeaderboard';

// Interfaces
import { BottomTabScreenNavigationProps } from '@/interfaces';

// SCREENS
import { SCREENS } from '@/constants';
import { isAndroid, SCREEN_HEIGHT } from '@/utils';
import { useFocusEffect } from '@react-navigation/native';
import { audioManager } from '@/configs';
import { useCallback, useState } from 'react';
import { BackHandler } from 'react-native';

type DegenArenaDashboardScreenProps = BottomTabScreenNavigationProps<
  typeof SCREENS.DEGEN_ARENA
>;

export const DegenArenaDashboardScreen = ({
  navigation,
}: DegenArenaDashboardScreenProps) => {
  const [isAudioPlaying, setIsAudioPlaying] = useState(
    audioManager.isTrackPlaying(),
  );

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

  const handleTogglePlayPause = async () => {
    await audioManager.togglePlayPause();
    setIsAudioPlaying(!isAudioPlaying);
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
    <>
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
      <Stack
        position="absolute"
        bottom={SCREEN_HEIGHT * (14 / 100)}
        right="$5"
        p="$2"
        br="$full"
        bw="$px"
        borderColor="#FFFFFF25"
        bg="#2F4D59"
        onPress={handleTogglePlayPause}>
        {isAudioPlaying ? <Volume2 size={24} /> : <VolumeOff size={24} />}
      </Stack>
    </>
  );
};
