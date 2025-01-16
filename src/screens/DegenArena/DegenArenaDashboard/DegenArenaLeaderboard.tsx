import { Spinner, XStack, YStack, Image, View } from 'tamagui';
import { FlashList } from '@shopify/flash-list';
import { ChevronRight, Triangle } from '@tamagui/lucide-icons';
import { Faction } from '@defi-app/sdk';

// Components
import { DegenRankCard, DegenRankLabel, Text } from '@/components';

// APIs
import { useTopFactions } from '@/apis/points';

// Utils
import { formatExperience } from '@/utils';

// Constants
import { colors } from '@/themes/colors';

interface DegenArenaLeaderboardProps {
  onViewFaction: (faction: Faction) => void;
}

export const DegenArenaLeaderboard = ({
  onViewFaction,
}: DegenArenaLeaderboardProps) => {
  const { data: topFactions = [], isLoading: isTopFactionsLoading } =
    useTopFactions();

  const renderRankChange = (change: number) => {
    if (change === 0) {
      return <View w="$2" h="$px" bg="$black30" />;
    }

    const isPositive = change > 0;

    return (
      <XStack gap="$0.5" alignItems="center">
        <View {...(!isPositive && { transform: [{ rotate: '180deg' }] })}>
          <Triangle
            size={8}
            fill={isPositive ? colors.green10 : colors.red20}
            color={isPositive ? colors.green10 : colors.red20}
          />
        </View>
        <Text
          size="tiny"
          weight="medium"
          variant={isPositive ? 'success' : 'error'}>
          {Math.abs(change)}
        </Text>
      </XStack>
    );
  };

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
        <XStack gap="$3" alignItems="center">
          <Image
            w="$12"
            h="$12"
            bw="$px"
            boc="$borderPrimary"
            br="$full"
            src={image}
          />
          <YStack gap="$1" alignItems="flex-start">
            <Text weight="medium" size="small">
              {factionName}
            </Text>

            <XStack gap="$1" alignItems="center">
              <DegenRankLabel rank={ranking} />
              {renderRankChange(ranking24hChange)}
            </XStack>
          </YStack>
        </XStack>

        <XStack alignItems="center" gap="$1">
          <Text size="small" weight="medium">
            {formatExperience(totalPoints)}
          </Text>
          <ChevronRight size={16} />
        </XStack>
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

      <YStack br="$xl" bw="$px" boc="$borderPrimary">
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
