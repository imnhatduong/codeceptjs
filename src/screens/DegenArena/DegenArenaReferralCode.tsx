import { YStack, Image } from 'tamagui';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as WebBrowser from 'expo-web-browser';

// Components
import { DegenArenaLayout } from '@/layouts';
import { Button, Text } from '@/components';
import { ShareReferralCodeIcon, SocialTwitterIcon } from '@/icons';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { DegenArenaOnboardingStackScreenProps } from '@/interfaces';

// Utils
import { getJoinArenaCopy } from '@/utils';

// APIs
import { useGetDefiUser } from '@/apis';
import { useDegenArenaAudio } from '@/hooks';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';
import { useAuthStore } from '@/stores';

type DegenArenaReferralCodeScreenProps = DegenArenaOnboardingStackScreenProps<
  typeof SCREENS.DEGEN_ARENA_REFERRAL_CODE
>;

export const DegenArenaReferralCodeScreen =
  ({}: DegenArenaReferralCodeScreenProps) => {
    const insets = useSafeAreaInsets();
    const setIsOnboardingDegenArena = useAuthStore(
      state => state.setIsOnboardingDegenArena,
    );

    useFocusEffect(
      useCallback(() => {
        setIsOnboardingDegenArena(true);

        return () => {
          setIsOnboardingDegenArena(false);
        };
      }, [setIsOnboardingDegenArena]),
    );

    const { data: user, isLoading: isLoadingReferralCode } = useGetDefiUser();

    const { isPlaying, togglePlayPause } = useDegenArenaAudio(
      require('@/assets/audios/onboarding-theme.mp3'),
    );

    const handleSkip = () => {
      setIsOnboardingDegenArena(false);
    };

    const handleShareReferralCode = async () => {
      await WebBrowser.openBrowserAsync(
        `https://twitter.com/intent/tweet?url=${getJoinArenaCopy(user?.referralCode || '')}`,
      );
    };

    return (
      <DegenArenaLayout
        isPlaying={isPlaying}
        onTogglePlayPause={togglePlayPause}>
        <YStack
          pt="$4"
          pb={insets.bottom + 24}
          px="$6"
          w="$full"
          flex={1}
          justifyContent="space-between">
          <YStack gap="$2">
            <Text weight="bold" size="extraLarge">
              Share your referral code
            </Text>
            <Text opacity={0.8} size="small">
              Earn 10% of your referral's XP when they use Defi App
            </Text>
            <YStack
              alignItems="center"
              justifyContent="center"
              width="$full"
              py="$8"
              br="$4"
              bw="$px"
              borderColor="$white70"
              bg="$white70"
              mt="$4">
              <Image
                source={require('@/assets/images/bg-grid.png')}
                position="absolute"
              />
              <ShareReferralCodeIcon />
            </YStack>
          </YStack>

          <YStack gap="$4">
            <Button
              variant="outline"
              borderColor="$white60"
              bg="$white70"
              onPress={handleSkip}>
              Maybe later
            </Button>
            <Button
              startIcon={<SocialTwitterIcon width="$4" height="$4" />}
              textStyle={{
                color: '$black10',
              }}
              isLoading={isLoadingReferralCode}
              onPress={handleShareReferralCode}>
              Share
            </Button>
          </YStack>
        </YStack>
      </DegenArenaLayout>
    );
  };
