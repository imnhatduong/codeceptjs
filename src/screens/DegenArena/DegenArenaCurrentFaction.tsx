import { Spinner, YStack } from 'tamagui';
import { LogOut, RefreshCcw } from '@tamagui/lucide-icons';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { DegenArenaFactionStackScreenProps } from '@/interfaces';

// Components
import { BlurredButton, DegenFactionCard } from '@/components';
import { DegenArenaLayout } from '@/layouts';

// APIs
import { useLeaveFaction, useUserFaction } from '@/apis/points';
import { useDegenArenaAudio } from '@/hooks';

type DegenArenaCurrentFactionScreenProps = DegenArenaFactionStackScreenProps<
  typeof SCREENS.DEGEN_ARENA_CURRENT_FACTION
>;

export const DegenArenaCurrentFactionScreen = ({
  navigation,
}: DegenArenaCurrentFactionScreenProps) => {
  const { isPlaying, togglePlayPause } = useDegenArenaAudio(
    require('@/assets/audios/degen-arena.mp3'),
  );

  const { data: userFaction, isLoading: isLoadingUserFaction } =
    useUserFaction();
  const {
    factionImage,
    ranking = 0,
    factionName = '',
    totalFactionPoints = 0,
    numberOfDegens = 0,
  } = userFaction || {};

  const handleLeaveFactionSuccess = () => {
    navigation.navigate(SCREENS.BOTTOM_TAB, {
      screen: SCREENS.DEGEN_ARENA,
    });
  };

  const { mutate: leaveFaction, isPending: isLeavingFaction } = useLeaveFaction(
    handleLeaveFactionSuccess,
  );

  const handleSwapFaction = () => {
    navigation.navigate(SCREENS.DEGEN_ARENA_FACTION_SEARCH);
  };

  const handleLeaveFaction = () => {
    leaveFaction();
  };

  return (
    <DegenArenaLayout isPlaying={isPlaying} onTogglePlayPause={togglePlayPause}>
      <YStack flex={1} justifyContent="space-between" p="$6" pt="$4">
        {isLoadingUserFaction ? (
          <Spinner />
        ) : (
          <DegenFactionCard
            avatar={factionImage}
            rank={ranking}
            factionName={factionName}
            experience={totalFactionPoints}
            numberOfDegens={numberOfDegens}
          />
        )}

        <YStack gap="$4">
          <BlurredButton
            startIcon={<RefreshCcw size="$5" />}
            onPress={handleSwapFaction}>
            Swap faction
          </BlurredButton>
          <BlurredButton
            startIcon={<LogOut size="$5" />}
            isLoading={isLeavingFaction}
            onPress={handleLeaveFaction}>
            Leave faction
          </BlurredButton>
        </YStack>
      </YStack>
    </DegenArenaLayout>
  );
};
