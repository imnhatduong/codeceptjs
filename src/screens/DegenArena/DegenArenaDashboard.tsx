import { ImageBackground } from 'react-native';
import { Image, Spinner, Stack, XStack, YStack } from 'tamagui';
import { LinearGradient } from 'tamagui/linear-gradient';

// Components
import {
  BlurredContent,
  Button,
  DegenProgress,
  DegenRankCard,
  Text,
  UserIdenticon,
} from '@/components';
import { MainLayout } from '@/layouts';
import { Gem } from '@tamagui/lucide-icons';

// APIs
import {
  useTopFactions,
  useTotalXP,
  useUserPoints,
  useUserUsername,
} from '@/apis/points';

// Utils
import { formatExperience } from '@/utils';

const MAX_XP = 1_000_000_000;

export const DegenArenaDashboardScreen = () => {
  const { data: totalPoints = 0, isLoading: isLoadingUserPoints } =
    useUserPoints();
  const { data: totalXP = 0, isLoading: isLoadingTotalXP } = useTotalXP();
  const { data: username = '', isLoading: isLoadingUsername } =
    useUserUsername();
  const { data: topFactions = [], isLoading: isTopFactionsLoading } =
    useTopFactions();

  const isLoadingUserInfo =
    isLoadingUserPoints || isLoadingTotalXP || isLoadingUsername;

  return (
    <MainLayout
      contentContainerStyle={{
        mt: 90,
        px: '$6',
        gap: '$8',
      }}>
      <YStack
        width="$full"
        borderRadius="$5"
        backgroundColor="$white70"
        shadowColor="black"
        shadowOffset={{ width: 0, height: 3 }}
        shadowOpacity={0.5}
        shadowRadius={1}>
        <ImageBackground
          source={require('@/assets/images/degen-arena-bg.png')}
          resizeMode="cover"
          borderTopLeftRadius={20}
          borderTopRightRadius={20}
          style={{
            position: 'relative',
          }}>
          <LinearGradient
            position="absolute"
            width="$full"
            height={'$full'}
            colors={['$black10', '#E6000000']}
            start={{ x: 0, y: 1 }}
            end={{ x: 0, y: 0 }}
          />
          <YStack alignItems="center" px="$4" pt="$5" pb="$6" gap="$6">
            <Stack
              position="relative"
              justifyContent="center"
              alignItems="center">
              <Image source={require('@/assets/images/degen-arena-logo.png')} />
              <Image
                position="absolute"
                source={require('@/assets/images/degen-arena-heading.png')}
              />
            </Stack>

            <XStack gap="$2">
              <Button
                flex={1}
                startIcon={<Gem size="$4.5" color="$black10" />}
                textStyle={{
                  color: '$black10',
                }}>
                Refer and earn
              </Button>

              <BlurredContent flex={1} intensity="light" borderRadius="$3">
                <Button
                  variant="ghost"
                  borderWidth="$px"
                  borderRadius="$3"
                  borderColor="$white60">
                  View rules
                </Button>
              </BlurredContent>
            </XStack>
          </YStack>

          <BlurredContent flex={1} intensity="base">
            <YStack borderWidth="$px" borderColor="$white70" padding="$4">
              <DegenProgress progress={totalXP} total={MAX_XP} />
            </YStack>
          </BlurredContent>
        </ImageBackground>

        {isLoadingUserInfo ? (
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
        )}
      </YStack>

      <YStack width="$full" gap="$8">
        {isTopFactionsLoading ? (
          <Spinner />
        ) : (
          topFactions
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
            )
        )}
      </YStack>
    </MainLayout>
  );
};
