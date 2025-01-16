import { ReactNode } from 'react';
import { User } from '@tamagui/lucide-icons';
import { Image, XStack, YStack } from 'tamagui';
import { DegenRankCard } from '../DegenRankCard';
import { Text } from '../Text';
import { formatExperience } from '@/utils';
import { DegenRankLabel } from '../DegenRankLabel';
import { UserIdenticon } from '../UserIdenticon';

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
  avatar?: string;
  experience: number;
  numberOfDegens: number;
}

export const DegenFactionCard = ({
  rank,
  factionName,
  avatar,
  experience,
  numberOfDegens,
}: DegenFactionCardProps) => {
  return (
    <DegenRankCard>
      <YStack
        justifyContent="center"
        alignItems="center"
        pt="$10"
        pb="$6"
        gap="$6">
        {avatar ? (
          <Image
            borderWidth="$1"
            borderColor="#E9C46F"
            borderRadius="$full"
            src={avatar}
            w={120}
            h={120}
          />
        ) : (
          <UserIdenticon username={factionName} size={120} />
        )}
        <Text textAlign="center" size="ultraLarge" weight="bold">
          {factionName}
        </Text>
        <XStack alignItems="center" gap="$2">
          <DegenRankLabel rank={rank} textStyle={{ size: 'small' }} />
          <StatBox>
            <User size="$4" />
            <Text size="small">{numberOfDegens}</Text>
          </StatBox>
          <StatBox>
            <Text size="small" weight="medium">
              {formatExperience(experience)}
            </Text>
          </StatBox>
        </XStack>
      </YStack>
    </DegenRankCard>
  );
};
