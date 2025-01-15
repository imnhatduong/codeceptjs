import { Spinner, XStack, YStack, Image } from 'tamagui';
import { Text, UserIdenticon } from '@/components';
import { formatExperience, formatNumberShort, formatPercent } from '@/utils';
import { useUserFaction, useUserPoints, useUserUsername } from '@/apis/points';

interface DegenArenaUserInfoProps {
  onJoinFaction: () => void;
  onViewCurrentFaction: () => void;
}

export const DegenArenaUserInfo = ({
  onJoinFaction,
  onViewCurrentFaction,
}: DegenArenaUserInfoProps) => {
  const { data: username = '', isLoading: isLoadingUsername } =
    useUserUsername();
  const { data: totalPoints = 0, isLoading: isLoadingUserPoints } =
    useUserPoints();
  const { data: userFaction, isLoading: isLoadingUserFaction } =
    useUserFaction();

  const isLoading =
    isLoadingUsername || isLoadingUserPoints || isLoadingUserFaction;

  return isLoading ? (
    <Spinner />
  ) : (
    <YStack p="$4" gap="$4">
      <XStack justifyContent="space-between" alignItems="center">
        <Text size="small" weight="medium">
          Faction
        </Text>

        {userFaction ? (
          <XStack gap="$1" alignItems="flex-end" onPress={onViewCurrentFaction}>
            <Image
              w="$5"
              h="$5"
              borderRadius="$full"
              src={userFaction.factionImage}
            />
            <Text size="small">{userFaction.factionName}</Text>
            <XStack bg="$black60" px="$2" py="$0.5" borderRadius="$xl">
              <Text size="extraTiny">
                {formatNumberShort(userFaction.totalFactionPoints || 0)} XP (
                {formatPercent(
                  (userFaction.degenFactionPoints || 0) /
                    (userFaction.totalFactionPoints || 1),
                )}
                )
              </Text>
            </XStack>
          </XStack>
        ) : (
          <Text size="small" onPress={onJoinFaction}>
            Join a faction
          </Text>
        )}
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
