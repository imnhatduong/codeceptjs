import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { YStack, Image, XStack, Avatar, View } from 'tamagui';
import { Button, Text } from '@/components';
import { MainLayout } from '@/layouts';
import { SCREENS } from '@/constants';
import { AppStackScreenProps } from '@/interfaces';
import { SCREEN_WIDTH } from '@/utils';

type WelcomeScreenProps = AppStackScreenProps<typeof SCREENS.WELCOME>;

export const WelcomeScreen = ({ navigation }: WelcomeScreenProps) => {
  const insets = useSafeAreaInsets();

  const handleEnterApp = () => {
    navigation.navigate(SCREENS.ROOT_STACK);
  };

  return (
    <MainLayout
      contentContainerStyle={{
        paddingTop: insets.top * 2,
      }}>
      <View flexGrow={1} w="$full">
        <View flexGrow={1}>
          <View
            flex={1}
            alignItems="center"
            justifyContent="center"
            pos="relative">
            <Image
              pos="absolute"
              w={SCREEN_WIDTH}
              objectFit="contain"
              source={require('@/assets/images/welcome-background.png')}
              testID="welcome-background-image"
            />
          </View>

          <YStack
            h="50%"
            gap="$4"
            alignItems="center"
            justifyContent="center"
            px="$6">
            <XStack
              backgroundColor="$green80"
              paddingHorizontal="$3"
              paddingVertical="$1.5"
              borderRadius="$full"
              alignItems="center"
              justifyContent="center"
              gap="$2">
              <XStack>
                {Array.from({ length: 3 }).map((_, indx) => (
                  <Avatar
                    key={indx}
                    circular
                    size="$4"
                    marginLeft={indx ? -6 : undefined} // Overlap the previous avatar
                  >
                    <Avatar.Image
                      src={require('@/assets/images/bitcoin-token.png')}
                    />
                  </Avatar>
                ))}
              </XStack>

              <Text variant="secondary" size="small" textAlign="center">
                Join 12.4K+ people using Defi App
              </Text>
            </XStack>

            <YStack gap="$2">
              <Text size="superLarge" weight="bold" textAlign="center">
                Welcome to Defi App
              </Text>
              <Text
                textAlign="center"
                variant="secondary"
                paddingHorizontal="$8">
                Experience decentralized Finance without the complexities of
                chains, bridges, and gas.
              </Text>
            </YStack>
          </YStack>
        </View>

        <View paddingHorizontal="$6">
          <Button
            onPress={handleEnterApp}
            textStyle={{
              adjustsFontSizeToFit: true,
            }}
            testID="enter-defi-app-button">
            Enter Defi App
          </Button>
        </View>
      </View>
    </MainLayout>
  );
};
