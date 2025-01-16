import { YStack } from 'tamagui';
import { Faction } from '@defi-app/sdk';

// Components
import { MainLayout } from '@/layouts';
import { DegenArenaDashboardBanner } from './DegenArenaDashboardBanner';
import { DegenArenaUserInfo } from './DegenArenaUserInfo';
import { DegenArenaLeaderboard } from './DegenArenaLeaderboard';

// Interfaces
import { DegenArenaStackScreenProps } from '@/interfaces';

// SCREENS
import { SCREENS } from '@/constants';

type DegenArenaDashboardScreenProps = DegenArenaStackScreenProps<
  typeof SCREENS.DEGEN_ARENA_DASHBOARD
>;

export const DegenArenaDashboardScreen = ({
  navigation,
}: DegenArenaDashboardScreenProps) => {
  const handleJoinFaction = () => {
    navigation.navigate(SCREENS.DEGEN_ARENA_FACTION_SEARCH);
  };

  const handleViewCurrentFaction = () => {
    navigation.navigate(SCREENS.DEGEN_ARENA_CURRENT_FACTION);
  };

  const handleNavigateFaction = (faction: Faction) => {
    navigation.navigate(SCREENS.DEGEN_ARENA_FACTION, {
      ...faction,
    });
  };

  return (
    <MainLayout
      contentContainerStyle={{
        pt: 105,
        px: '$6',
        gap: '$8',
      }}>
      <YStack
        width="$full"
        borderRadius="$5"
        backgroundColor="$white70"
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
  );
};
