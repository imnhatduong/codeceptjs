import { ReactNode } from 'react';
import { User } from '@tamagui/lucide-icons';
import { Image, XStack, YStack } from 'tamagui';
import { DegenRankCard } from '../DegenRankCard';
import { Text } from '../Text';

const StatBox = ({ children }: { children: ReactNode }) => (
  <XStack
    alignItems="center"
    gap="$1"
    borderRadius="$2"
    paddingVertical="$1"
    paddingHorizontal="$2"
    backgroundColor="$white60">
    {children}
  </XStack>
);

interface DegenFactionCardProps {
  rank: number;
  factionName: string;
  avatar: string;
  experience: string;
}

const RANK_IMAGES: Record<number, string> = {
  1: require('@/assets/images/blue-crown.png'),
  2: require('@/assets/images/red-crown.png'),
  3: require('@/assets/images/purple-crown.png'),
};

export const DegenFactionCard = ({
  rank,
  factionName,
  avatar,
  experience,
}: DegenFactionCardProps) => {
  return (
    <DegenRankCard variant="BASE">
      <YStack
        justifyContent="center"
        alignItems="center"
        pt="$10"
        pb="$6"
        gap="$6">
        <Image
          borderWidth="$1"
          borderColor="#E9C46F"
          src={avatar}
          w={120}
          h={120}
        />
        <Text textAlign="center" size="ultraLarge" weight="bold">
          {factionName}
        </Text>
        <XStack alignItems="center" gap="$2">
          <StatBox>
            {RANK_IMAGES[rank] && <Image src={RANK_IMAGES[rank]} />}
            <Text size="small" weight="medium" color="#FFD600">
              {rank}
            </Text>
          </StatBox>
          <StatBox>
            <User size="$4" />
            <Text size="small">154</Text>
          </StatBox>
          <StatBox>
            <Text size="small" weight="medium">
              {experience} XP
            </Text>
          </StatBox>
        </XStack>
      </YStack>
    </DegenRankCard>
  );
};
