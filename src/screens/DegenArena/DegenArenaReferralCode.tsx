import { useCallback } from 'react';
import { YStack, Image } from 'tamagui';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as WebBrowser from 'expo-web-browser';
import { BackHandler } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

// Components
import { DegenArenaLayout } from '@/layouts';
import { Button, Text } from '@/components';
import { ShareReferralCodeIcon, SocialTwitterIcon } from '@/icons';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { DegenArenaOnboardingStackScreenProps } from '@/interfaces';

// Utils
import { getJoinArenaCopy, isAndroid } from '@/utils';

// APIs
import { useGetDefiUser } from '@/apis';
import { useAuthStore } from '@/stores';
import { audioManager } from '@/configs';
import { DegenArenaSoundWrapper } from './DegenArenaSoundWrapper';

type DegenArenaReferralCodeScreenProps = DegenArenaOnboardingStackScreenProps<
  typeof SCREENS.DEGEN_ARENA_REFERRAL_CODE
>;

export const DegenArenaReferralCodeScreen = ({
  navigation,
}: DegenArenaReferralCodeScreenProps) => {
  const insets = useSafeAreaInsets();
  const setIsOnboardingDegenArena = useAuthStore(
    state => state.setIsOnboardingDegenArena,
  );

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        navigation.replace(SCREENS.BOTTOM_TAB, {
          screen: SCREENS.HOME,
        });
        return true;
      };

      isAndroid &&
        BackHandler.addEventListener('hardwareBackPress', onBackPress);
      setIsOnboardingDegenArena(true);
      return () => {
        setIsOnboardingDegenArena(false);
        isAndroid &&
          BackHandler.removeEventListener('hardwareBackPress', onBackPress);
      };
    }, [navigation, setIsOnboardingDegenArena]),
  );

  const { data: user, isLoading: isLoadingReferralCode } = useGetDefiUser();

  const handleSkip = () => {
    setIsOnboardingDegenArena(false);
    audioManager.loadAndPlay(require('@/assets/audios/degen-arena.mp3'));
  };

  const handleShareReferralCode = async () => {
    await WebBrowser.openBrowserAsync(
      `https://twitter.com/intent/tweet?url=${getJoinArenaCopy(user?.referralCode || '')}`,
    );
  };

  return (
    <DegenArenaSoundWrapper>
      <DegenArenaLayout>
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
    </DegenArenaSoundWrapper>
  );
};
