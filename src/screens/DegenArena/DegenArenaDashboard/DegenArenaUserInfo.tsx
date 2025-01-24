import { Spinner, XStack, YStack } from 'tamagui';
import { Text, UserIdenticon } from '@/components';
import { formatExperience } from '@/utils';
import { useUserFaction, useUserPoints, useUserUsername } from '@/apis/points';
import { ChevronRight } from '@tamagui/lucide-icons';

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
    <YStack bblr="$5" bbrr="$5" backgroundColor="$green60" p="$4" gap="$4">
      <XStack py="$3" justifyContent="space-between" alignItems="center">
        <Text flex={1} size="small" weight="medium">
          Faction
        </Text>

        {userFaction ? (
          <XStack
            flex={1}
            gap="$0.5"
            alignItems="center"
            onPress={onViewCurrentFaction}>
            <Text
              flex={1}
              size="small"
              textAlign="right"
              opacity={0.8}
              numberOfLines={1}
              ellipsizeMode="tail">
              {userFaction.factionName}
            </Text>
            <ChevronRight size={16} opacity={0.8} />
          </XStack>
        ) : (
          <Text size="small" opacity={0.8} onPress={onJoinFaction}>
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
          <Text size="small" opacity={0.8}>
            @{username}
          </Text>
        </XStack>
      </XStack>
      <XStack py="$3" justifyContent="space-between" alignItems="center">
        <Text size="small" weight="medium">
          XP Earned
        </Text>
        <Text size="small" opacity={0.8}>
          {formatExperience(totalPoints || 0)}
        </Text>
      </XStack>
    </YStack>
  );
};
