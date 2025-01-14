import { ImageBackground } from 'react-native';
import { Avatar, Image, Stack, XStack, YStack } from 'tamagui';
import { LinearGradient } from 'tamagui/linear-gradient';

// Components
import {
  Button,
  Text,
  BlurredContent,
  DegenProgress,
  DegenRankCard,
} from '@/components';
import { MainLayout } from '@/layouts';

// Icons
import { Gem } from '@tamagui/lucide-icons';
import { formatExperience } from '@/utils';

export const DegenArenaDashboardScreen = () => {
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
              <DegenProgress progress={1.4} total={3.2} />
            </YStack>
          </BlurredContent>
        </ImageBackground>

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
              <Avatar size="$5" borderRadius="$full">
                <Avatar.Image src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80" />
              </Avatar>
              <Text size="small">@mybigass</Text>
            </XStack>
          </XStack>
          <XStack justifyContent="space-between" alignItems="center">
            <Text size="small" weight="medium">
              XP Earned
            </Text>
            <Text size="small">{formatExperience(1234)}</Text>
          </XStack>
        </YStack>
      </YStack>

      <YStack width="$full" gap="$8">
        <DegenRankCard userName="Monad" experience={1234567} variant="TOP1" />
        <DegenRankCard
          userName="Berachain"
          experience={1234567}
          variant="TOP2"
        />
        <DegenRankCard userName="EtherFi" experience={1234567} variant="TOP3" />
      </YStack>
    </MainLayout>
  );
};
