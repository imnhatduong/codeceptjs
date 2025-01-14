import { Image, XStack } from 'tamagui';
import { Text } from '../Text';

interface DegenRankLabelProps {
  rank: number;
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

export const DegenRankLabel = ({ rank }: DegenRankLabelProps) => {
  const rankStyle = rank <= 3 ? RANKS[rank as 1 | 2 | 3] : RANKS.BASE;

  return (
    <XStack
      alignItems="center"
      gap="$1"
      borderRadius="$2"
      paddingVertical="$1"
      paddingHorizontal="$2"
      backgroundColor="$white60">
      <Image src={rankStyle.image} />
      <Text size="small" weight="medium" color={rankStyle.color}>
        {rank}
      </Text>
    </XStack>
  );
};
