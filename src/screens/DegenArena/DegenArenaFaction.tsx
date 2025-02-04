import { Spinner, YStack } from 'tamagui';
import { LogIn } from '@tamagui/lucide-icons';

// Components
import { BlurredButton, DegenFactionCard } from '@/components';
import { DegenArenaLayout } from '@/layouts';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { DegenArenaFactionStackScreenProps } from '@/interfaces';

// APIs
import { useJoinFaction, useUserFaction } from '@/apis/points';
import { DegenArenaSoundWrapper } from './DegenArenaSoundWrapper';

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
      return (
        <BlurredButton
          pointerEvents="none"
          textStyle={{
            color: '$white60',
          }}>
          Joined Faction
        </BlurredButton>
      );
    }

    return (
      <BlurredButton
        isLoading={isLoadingJoinFaction}
        startIcon={<LogIn size="$5" />}
        onPress={handleJoinFaction}>
        Join Faction
      </BlurredButton>
    );
  };

  return (
    <DegenArenaSoundWrapper>
      <DegenArenaLayout>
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
    </DegenArenaSoundWrapper>
  );
};
