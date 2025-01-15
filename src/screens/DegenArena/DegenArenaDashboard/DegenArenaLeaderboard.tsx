import { useTopFactions } from '@/apis/points';
import { DegenRankCard } from '@/components';
import { Spinner, YStack } from 'tamagui';

export const DegenArenaLeaderboard = () => {
  const { data: topFactions = [], isLoading: isTopFactionsLoading } =
    useTopFactions();

  return isTopFactionsLoading ? (
    <Spinner />
  ) : (
    <YStack width="$full" gap="$8">
      {topFactions
        ?.slice(0, 3)
        .map(
          ({
            factionName,
            totalPoints: factionTotalPoints,
            ranking,
            image,
          }) => (
            <DegenRankCard
              key={factionName}
              userName={factionName}
              experience={factionTotalPoints}
              ranking={ranking as 1 | 2 | 3}
              image={image}
            />
          ),
        )}
    </YStack>
  );
};
