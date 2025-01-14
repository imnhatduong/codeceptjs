import { DegenArenaLayout } from '@/layouts';
import { DegenArenaHeader } from './DegenArenaHeader';
import { DegenArenaStackScreenProps } from '@/interfaces';
import { SCREENS } from '@/constants';
import { YStack, Image } from 'tamagui';
import { Button, Text } from '@/components';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ShareReferralCodeIcon, SocialTwitterIcon } from '@/icons';

type DegenArenaReferralCodeScreenProps = DegenArenaStackScreenProps<
  typeof SCREENS.DEGEN_ARENA_REFERRAL_CODE
>;

export const DegenArenaReferralCodeScreen = ({
  navigation,
}: DegenArenaReferralCodeScreenProps) => {
  const insets = useSafeAreaInsets();

  const handleClose = () => {
    navigation.navigate(SCREENS.BOTTOM_TAB);
  };

  const handleSkip = () => {
    navigation.navigate(SCREENS.DEGEN_ARENA_DASHBOARD);
  };

  const handleShareReferralCode = () => {
    // TODO: Will handle share referral code
  };

  return (
    <DegenArenaLayout>
      <DegenArenaHeader onClose={handleClose} />

      <YStack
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
            onPress={handleShareReferralCode}>
            Share
          </Button>
        </YStack>
      </YStack>
    </DegenArenaLayout>
  );
};
