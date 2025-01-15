import { Spinner, XStack, YStack } from 'tamagui';
import { Text, UserIdenticon } from '@/components';
import { formatExperience } from '@/utils';
import { useUserPoints, useUserUsername } from '@/apis/points';

export const DegenArenaUserInfo = () => {
  const { data: username = '', isLoading: isLoadingUsername } =
    useUserUsername();
  const { data: totalPoints = 0, isLoading: isLoadingUserPoints } =
    useUserPoints();

  const isLoading = isLoadingUsername || isLoadingUserPoints;

  return isLoading ? (
    <Spinner />
  ) : (
    <YStack p="$4" gap="$4">
      <XStack justifyContent="space-between" alignItems="center">
        <Text size="small" weight="medium">
          Faction
        </Text>
        <Text size="small">Join a faction</Text>
      </XStack>
      <XStack justifyContent="space-between" alignItems="center">
        <Text size="small" weight="medium">
          Username
        </Text>
        <XStack gap="$2" alignItems="center">
          <UserIdenticon username={username} />
          <Text size="small">@{username}</Text>
        </XStack>
      </XStack>
      <XStack justifyContent="space-between" alignItems="center">
        <Text size="small" weight="medium">
          XP Earned
        </Text>
        <Text size="small">{formatExperience(totalPoints || 0)}</Text>
      </XStack>
    </YStack>
  );
};
