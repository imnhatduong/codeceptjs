import { GetProps, Image, View, XStack } from 'tamagui';
import { Text } from '../Text';
import { Triangle } from '@tamagui/lucide-icons';
import { colors } from '@/themes/colors';

interface DegenRankLabelProps {
  rank: number;
  change?: number;
  textStyle?: GetProps<typeof Text>;
}

const RANKS = {
  1: {
    color: '#00F7FF',
    image: require('@/assets/images/blue-crown.png'),
  },
  2: {
    color: '#952A24',
    image: require('@/assets/images/red-crown.png'),
  },
  3: {
    color: '#DC78F0',
    image: require('@/assets/images/purple-crown.png'),
  },
  BASE: {
    color: '$white10',
    image: require('@/assets/images/base-crown.png'),
  },
} as const;

export const DegenRankLabel = ({
  rank = 0,
  change,
  textStyle,
}: DegenRankLabelProps) => {
  const rankStyle =
    rank > 0 && rank <= 3 ? RANKS[rank as 1 | 2 | 3] : RANKS.BASE;

  const renderRankChange = () => {
    if (typeof change !== 'number') return null;

    if (change === 0) {
      return (
        <XStack testID="rank-zero" gap="$1" alignItems="center">
          <View h="$2.5" w="$px" bg="$green35" />
          <View w="$2" h="$px" bg="$black30" />
        </XStack>
      );
    }

    const isPositive = change > 0;

    return (
      <XStack gap="$1" alignItems="center">
        <View h="$2.5" w="$px" bg="$green35" />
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
      </XStack>
    );
  };

  return (
    <XStack
      testID="degen-rank"
      alignItems="center"
      gap="$1"
      borderRadius="$2"
      paddingVertical="$1"
      paddingHorizontal="$2"
      backgroundColor="$white60">
      <Image w="$4" h="$4" src={rankStyle.image} />
      <Text size="tiny" weight="medium" color={rankStyle.color} {...textStyle}>
        {rank}
      </Text>

      {renderRankChange()}
    </XStack>
  );
};
