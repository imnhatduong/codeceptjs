import { Spinner, YStack } from 'tamagui';
import { LogOut, RefreshCcw } from '@tamagui/lucide-icons';
import { Button, BlurredButton, DegenFactionCard } from '@/components';
import { DegenArenaLayout } from '@/layouts';
import { SCREENS } from '@/constants';
import { DegenArenaStackScreenProps } from '@/interfaces';
import { useUserFaction } from '@/apis/points';

type DegenArenaFactionScreenProps = DegenArenaStackScreenProps<
  typeof SCREENS.DEGEN_ARENA_FACTION
>;

export const DegenArenaFactionScreen = ({
  route: {
    params: {
      factionId,
      factionName,
      totalPoints,
      ranking,
      image,
      numberOfDegens,
    },
  },
}: DegenArenaFactionScreenProps) => {
  const { data: userFaction, isLoading: isUserFactionLoading } =
    useUserFaction();
  const alreadyInFaction = userFaction?.factionId === factionId;

  const renderActions = () => {
    if (isUserFactionLoading) {
      return <Spinner />;
    }

    if (alreadyInFaction) {
      return <Button disabled>Joined Faction</Button>;
    }

    return (
      <YStack gap="$4">
        <BlurredButton startIcon={<RefreshCcw size="$5" />}>
          Swap faction
        </BlurredButton>
        <BlurredButton startIcon={<LogOut size="$5" />}>
          Leave faction
        </BlurredButton>
      </YStack>
    );
  };

  return (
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
  );
};
