import { Spinner, XStack, YStack, Image } from 'tamagui';
import { FlashList } from '@shopify/flash-list';
import { Faction } from '@defi-app/sdk';

// Components
import { DegenRankCard, DegenRankLabel, Text } from '@/components';

// APIs
import { useTopFactions } from '@/apis/points';

// Utils
import { formatExperience } from '@/utils';

interface DegenArenaLeaderboardProps {
  onViewFaction: (faction: Faction) => void;
}

export const DegenArenaLeaderboard = ({
  onViewFaction,
}: DegenArenaLeaderboardProps) => {
  const { data: topFactions = [], isLoading: isTopFactionsLoading } =
    useTopFactions();

  const handleRenderItem = ({
    item,
    index,
  }: {
    item: Faction;
    index: number;
  }) => {
    const { factionName, image, totalPoints, ranking, ranking24hChange } = item;

    return (
      <XStack
        w="$full"
        flex={1}
        alignItems="center"
        justifyContent="space-between"
        p="$4"
        {...(!!index && {
          borderTopWidth: '$px',
          borderTopColor: '$borderPrimary',
        })}
        pressStyle={{ opacity: 0.8 }}
        onPress={() => onViewFaction(item)}>
        <XStack gap="$3" alignItems="center" flex={1}>
          <Image
            flexShrink={0}
            w="$12"
            h="$12"
            bw="$px"
            boc="$borderPrimary"
            br="$full"
            src={image}
          />
          <YStack gap="$1" alignItems="flex-start" flex={1}>
            <Text weight="medium" size="small" flex={1} numberOfLines={1}>
              {factionName}
            </Text>

            <DegenRankLabel rank={ranking} change={ranking24hChange} />
          </YStack>
        </XStack>

        <YStack alignItems="flex-end" gap="$1">
          <Text size="small" weight="medium">
            XP Pool
          </Text>
          <Text size="small" weight="medium" opacity={0.5}>
            {formatExperience(totalPoints)}
          </Text>
        </YStack>
      </XStack>
    );
  };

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

      <YStack br="$xl" bw="$px" boc="$green35" backgroundColor="$green60">
        <FlashList
          data={topFactions}
          keyExtractor={({ factionId }) => factionId}
          renderItem={handleRenderItem}
          estimatedItemSize={5}
        />
      </YStack>
    </YStack>
  );
};
