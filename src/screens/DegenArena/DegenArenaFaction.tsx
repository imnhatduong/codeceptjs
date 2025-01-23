import { Spinner, YStack } from 'tamagui';

// Components
import { Button, DegenFactionCard } from '@/components';
import { DegenArenaLayout } from '@/layouts';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { DegenArenaFactionStackScreenProps } from '@/interfaces';

// APIs
import { useJoinFaction, useUserFaction } from '@/apis/points';
import { useDegenArenaAudio } from '@/hooks';

type DegenArenaFactionScreenProps = DegenArenaFactionStackScreenProps<
  typeof SCREENS.DEGEN_ARENA_FACTION
>;

export const DegenArenaFactionScreen = ({
  navigation,
  route: {
    params: {
      factionId,
      factionName,
      totalPoints,
      ranking,
      image,
      numberOfDegens,
      ownerXLink,
    },
  },
}: DegenArenaFactionScreenProps) => {
  const { isPlaying, togglePlayPause } = useDegenArenaAudio(
    require('@/assets/audios/degen-arena.mp3'),
  );

  const { data: userFaction, isLoading: isUserFactionLoading } =
    useUserFaction();
  const alreadyInFaction = userFaction?.factionId === factionId;

  const handleJoinFactionSuccess = () => {
    navigation.replace(SCREENS.DEGEN_ARENA_FACTION_JOINED, {
      factionName,
      totalPoints,
      ranking,
      image,
      numberOfDegens,
      ownerXLink,
    });
  };

  const { mutateAsync: joinFaction, isPending: isLoadingJoinFaction } =
    useJoinFaction({
      onSuccessCallback: handleJoinFactionSuccess,
    });

  const handleJoinFaction = () => {
    joinFaction(factionId);
  };

  const renderActions = () => {
    if (isUserFactionLoading) {
      return <Spinner />;
    }

    if (alreadyInFaction) {
      return <Button disabled>Joined Faction</Button>;
    }

    return (
      <Button isLoading={isLoadingJoinFaction} onPress={handleJoinFaction}>
        Join Faction
      </Button>
    );
  };

  return (
    <DegenArenaLayout isPlaying={isPlaying} onTogglePlayPause={togglePlayPause}>
      <YStack flex={1} justifyContent="space-between" p="$6" pt="$4">
        <DegenFactionCard
          avatar={image}
          rank={ranking}
          factionName={factionName}
          experience={totalPoints}
          numberOfDegens={numberOfDegens}
        />

        {renderActions()}
      </YStack>
    </DegenArenaLayout>
  );
};
