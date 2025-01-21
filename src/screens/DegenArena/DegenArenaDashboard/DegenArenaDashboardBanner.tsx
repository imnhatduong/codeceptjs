import { useState } from 'react';
import { ImageBackground, StyleSheet } from 'react-native';
import { Image, Stack, XStack, YStack } from 'tamagui';
import { LinearGradient } from 'tamagui/linear-gradient';
import * as WebBrowser from 'expo-web-browser';

// Constants
import {
  DEGEN_ARENA_RULES_URL,
  MAX_XP,
  SOCIALS,
  REFERRAL_BASE_URL,
} from '@/constants';
import { colors } from '@/themes/colors';

// Components
import {
  BlurredContent,
  Button,
  CopyButton,
  DegenProgress,
  Sheet,
  Text,
} from '@/components';
import { Gem } from '@tamagui/lucide-icons';
import { SocialDiscordIcon, SocialTwitterIcon } from '@/icons';

// APIs
import { useGetDefiUser } from '@/apis';
import { useTotalXP } from '@/apis/points';

export const DegenArenaDashboardBanner = () => {
  const [isOpenShareSheet, setIsOpenShareSheet] = useState(false);

  const { data: totalXP = 0 } = useTotalXP();
  const { data: user } = useGetDefiUser();

  const referralLink = `${REFERRAL_BASE_URL}${user?.referralCode || ''}`;

  const handleViewRules = async () => {
    await WebBrowser.openBrowserAsync(DEGEN_ARENA_RULES_URL);
  };

  const handlePressReferAndEarn = () => {
    setIsOpenShareSheet(true);
  };

  const handleNavigateSocialSite = async (social: keyof typeof SOCIALS) => {
    await WebBrowser.openBrowserAsync(SOCIALS[social]);
  };

  return (
    <>
      <ImageBackground
        source={require('@/assets/images/degen-arena-bg.png')}
        resizeMode="cover"
        borderTopLeftRadius={20}
        borderTopRightRadius={20}
        style={{
          position: 'relative',
        }}>
        <LinearGradient
          {...StyleSheet.absoluteFillObject}
          colors={['#000000E5', '#00000000']}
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
            <Button flex={1} onPress={handlePressReferAndEarn}>
              <XStack alignItems="center" gap="$1">
                <Gem size={18} color={colors.black10} />
                <Text size="small" color="$black10" weight="medium">
                  Refer
                </Text>
              </XStack>
            </Button>

            <BlurredContent flex={1} intensity="light" borderRadius="$3">
              <Button
                variant="ghost"
                borderWidth="$px"
                borderRadius="$3"
                borderColor="$white60"
                textStyle={{
                  size: 'small',
                }}
                onPress={handleViewRules}>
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

      <Sheet
        isOpen={isOpenShareSheet}
        snapPoints={[40]}
        onOpenChange={setIsOpenShareSheet}>
        <YStack w="$full" alignItems="center" gap="$4">
          <Text textAlign="center" size="large" weight="bold">
            Refer a friend, earn XP
          </Text>
          <Text textAlign="center" size="small" opacity={0.8}>
            Earn 10% of your referral's XP when they use Defi App
          </Text>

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
              onPress={() => handleNavigateSocialSite('twitter')}>
              <SocialTwitterIcon width={20} height={20} color="$white10" />
            </Button>
            <Button
              fit={true}
              flex={1}
              variant="secondary"
              borderWidth="$px"
              borderColor="$borderPrimary"
              onPress={() => handleNavigateSocialSite('discord')}>
              <SocialDiscordIcon width={20} height={20} />
            </Button>
          </XStack>
        </YStack>
      </Sheet>
    </>
  );
};
