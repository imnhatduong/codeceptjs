import { XStack, YStack } from 'tamagui';
import { X } from '@tamagui/lucide-icons';
import { ImageBackground } from 'expo-image';
import { StyleSheet } from 'react-native';
import { openBrowserAsync } from 'expo-web-browser';

// Components
import { Button, CopyButton, Text } from '@/components';
import { SocialDiscordIcon, SocialTwitterIcon } from '@/icons';

// Constants
import { REFERRAL_BASE_URL, SCREENS, SOCIALS } from '@/constants';

// Interfaces
import { DashboardStackScreenProps } from '@/interfaces';

// APIs
import { useGetDefiUser } from '@/apis';

type ReferralCodeModalProps = DashboardStackScreenProps<
  typeof SCREENS.REFERRAL_CODE_MODAL
>;

export const ReferralCodeModal = ({ navigation }: ReferralCodeModalProps) => {
  const { data: user } = useGetDefiUser();

  const referralLink = `${REFERRAL_BASE_URL}${user?.referralCode || ''}`;

  const handleNavigateSocialSite = async (social: keyof typeof SOCIALS) => {
    await openBrowserAsync(SOCIALS[social]);
  };

  return (
    <YStack flex={1} alignItems="center" justifyContent="center">
      <YStack
        {...StyleSheet.absoluteFillObject}
        bg="$backgroundOverlay"
        onPress={navigation.goBack}
      />

      <YStack px="$4">
        <YStack
          w="$full"
          bg="$primary"
          bw="$px"
          br="$6"
          overflow="hidden"
          boc="$borderPrimary">
          <ImageBackground
            source={require('@/assets/images/referral-code-cover.webp')}
            style={{
              height: 220,
              padding: 24,
              alignItems: 'flex-end',
            }}>
            <X onPress={navigation.goBack} />
          </ImageBackground>

          <YStack p="$6" gap="$6">
            <YStack gap="$2">
              <Text textAlign="center" size="large" weight="bold">
                Share your referral code
              </Text>
              <Text textAlign="center" size="small" opacity={0.8}>
                Earn 10% of your referral's XP when they use Defi App.
              </Text>
            </YStack>

            <CopyButton
              value={referralLink}
              borderWidth="$px"
              borderColor="$borderPrimary"
              borderRadius="$xl"
              p="$2">
              <XStack flex={1} px="$2">
                <Text size="small">{referralLink}</Text>
              </XStack>
            </CopyButton>

            <XStack gap="$2">
              <Button
                fit={true}
                flex={1}
                variant="secondary"
                borderWidth="$px"
                borderColor="$borderPrimary"
                onPress={() => handleNavigateSocialSite('discord')}>
                <SocialDiscordIcon width={20} height={20} />
              </Button>

              <Button
                fit={true}
                flex={1}
                variant="secondary"
                borderWidth="$px"
                borderColor="$borderPrimary"
                onPress={() => handleNavigateSocialSite('twitter')}>
                <SocialTwitterIcon width={20} height={20} color="$white10" />
              </Button>
            </XStack>

            <XStack>
              <Button
                textStyle={{ color: '$black10' }}
                onPress={navigation.goBack}>
                Done
              </Button>
            </XStack>
          </YStack>
        </YStack>
      </YStack>
    </YStack>
  );
};
