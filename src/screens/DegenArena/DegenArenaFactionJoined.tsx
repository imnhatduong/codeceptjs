import { YStack } from 'tamagui';
import * as WebBrowser from 'expo-web-browser';

// Components
import { BlurredButton, Button, DegenFactionCard, Text } from '@/components';
import { DegenArenaLayout } from '@/layouts';
import { SocialTwitterIcon } from '@/icons';

// Interfaces
import { DegenArenaFactionStackScreenProps } from '@/interfaces';

// Constants
import { SCREENS } from '@/constants';

// APIs
import { useGetDefiUser } from '@/apis';

// Utils
import { getJoinFactionCopy } from '@/utils';
import { useDegenArenaAudio } from '@/hooks';

type DegenArenaFactionJoinedScreenProps = DegenArenaFactionStackScreenProps<
  typeof SCREENS.DEGEN_ARENA_FACTION_JOINED
>;

export const DegenArenaFactionJoinedScreen = ({
  navigation,
  route: {
    params: {
      factionName,
      totalPoints,
      ranking,
      image,
      numberOfDegens,
      ownerXLink,
    },
  },
}: DegenArenaFactionJoinedScreenProps) => {
  const { isPlaying, togglePlayPause } = useDegenArenaAudio(
    require('@/assets/audios/degen-arena.mp3'),
  );

  const { data: user, isLoading: isLoadingReferralCode } = useGetDefiUser();

  const referralMessage = getJoinFactionCopy(
    user?.referralCode || '',
    ownerXLink
      ? `@${ownerXLink.replace(/^@|^https?:\/\/(twitter|x)\.com\//i, '')}`
      : factionName,
  );

  const handleClose = () => {
    navigation.replace(SCREENS.BOTTOM_TAB, {
      screen: SCREENS.DEGEN_ARENA,
    });
  };

  const handleShare = async () => {
    await WebBrowser.openBrowserAsync(
      `https://twitter.com/intent/tweet?url=${referralMessage}`,
    );
  };

  return (
    <DegenArenaLayout isPlaying={isPlaying} onTogglePlayPause={togglePlayPause}>
      <YStack flex={1} justifyContent="space-between" p="$6" pt="$4">
        <YStack gap="$10">
          <Text textAlign="center" size="extraLarge" weight="bold">
            You’ve joined {factionName}!
          </Text>
          <DegenFactionCard
            avatar={image}
            rank={ranking}
            factionName={factionName}
            experience={totalPoints}
            numberOfDegens={numberOfDegens}
          />
        </YStack>
        <YStack gap="$4">
          <BlurredButton onPress={handleClose}>Maybe later</BlurredButton>
          <Button
            startIcon={<SocialTwitterIcon width="$4" height="$4" />}
            textStyle={{
              color: '$black10',
            }}
            isLoading={isLoadingReferralCode}
            onPress={handleShare}>
            Share
          </Button>
        </YStack>
      </YStack>
    </DegenArenaLayout>
  );
};
