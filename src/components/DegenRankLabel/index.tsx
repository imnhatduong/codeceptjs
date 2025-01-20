import { GetProps, Image, XStack } from 'tamagui';
import { Text } from '../Text';

interface DegenRankLabelProps {
  rank: number;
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
  textStyle,
}: DegenRankLabelProps) => {
  const rankStyle =
    rank > 0 && rank <= 3 ? RANKS[rank as 1 | 2 | 3] : RANKS.BASE;

  return (
    <XStack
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
    </XStack>
  );
};
