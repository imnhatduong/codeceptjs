import { StyleSheet } from 'react-native';
import {
  ImageBackground as EImageBackground,
  Image as EImage,
} from 'expo-image';
import { Stack, XStack, YStack } from 'tamagui';
import { LinearGradient } from 'tamagui/linear-gradient';
import * as WebBrowser from 'expo-web-browser';

// Constants
import { DEGEN_ARENA_RULES_URL, MAX_XP } from '@/constants';
import { colors } from '@/themes/colors';

// Components
import {
  BlurredButton,
  BlurredContent,
  Button,
  DegenProgress,
  Text,
} from '@/components';
import { Gem } from '@tamagui/lucide-icons';

// APIs
import { useTotalXP } from '@/apis/points';

interface DegenArenaDashboardBannerProps {
  onOpenReferralModal: () => void;
}

export const DegenArenaDashboardBanner = ({
  onOpenReferralModal,
}: DegenArenaDashboardBannerProps) => {
  const { data: totalXP = 0 } = useTotalXP();

  const handleViewRules = async () => {
    await WebBrowser.openBrowserAsync(DEGEN_ARENA_RULES_URL);
  };

  return (
    <EImageBackground
      source={require('@/assets/images/arena-art.webp')}
      imageStyle={{
        height: 330,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
      }}
      style={{
        position: 'relative',
      }}>
      <LinearGradient
        {...StyleSheet.absoluteFillObject}
        colors={['#000000E5', '#00000000']}
        start={{ x: 0, y: 1 }}
        end={{ x: 0, y: 0 }}
      />
      <YStack alignItems="center" px="$4" pt="$5" pb="$6" gap="$5">
        <Stack position="relative" justifyContent="center" alignItems="center">
          <EImage
            source={require('@/assets/images/arena-symbol.webp')}
            style={{
              width: 115,
              height: 107,
            }}
          />
          <YStack
            w="$full"
            pos="absolute"
            justifyContent="center"
            alignItems="center"
            gap="$2.5">
            <EImage
              source={require('@/assets/images/arena-defi-app.png')}
              style={{
                width: 74,
                height: 10,
              }}
            />
            <EImage
              source={require('@/assets/images/arena-logo.png')}
              style={{
                width: '100%',
                height: 35,
                resizeMode: 'contain',
              }}
            />
          </YStack>
        </Stack>

        <XStack gap="$2">
          <Button
            flex={1}
            minHeight="$10"
            height="$10"
            onPress={onOpenReferralModal}>
            <XStack alignItems="center" gap="$1">
              <Gem size={18} color={colors.black10} />
              <Text size="small" color="$black10" weight="medium">
                Refer
              </Text>
            </XStack>
          </Button>

          <Stack flex={1}>
            <BlurredButton
              minHeight="$10"
              height="$10"
              borderWidth="$px"
              borderRadius="$3"
              borderColor="$white60"
              textStyle={{
                size: 'small',
              }}
              onPress={handleViewRules}>
              View rules
            </BlurredButton>
          </Stack>
        </XStack>
      </YStack>

      <BlurredContent flex={1} intensity="base">
        <YStack
          borderTopWidth="$px"
          borderBottomWidth="$px"
          borderTopColor="$white60"
          borderBottomColor="$green35"
          padding="$4">
          <DegenProgress progress={totalXP} total={MAX_XP} />
        </YStack>
      </BlurredContent>
    </EImageBackground>
  );
};
