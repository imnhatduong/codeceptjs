import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { YStack, Image, XStack, Avatar } from 'tamagui';
import { Button, Text } from '@/components';
import { MainLayout } from '@/layouts';
import { SCREENS } from '@/constants';
import { AppStackScreenProps } from '@/interfaces';

type WelcomeScreenProps = AppStackScreenProps<typeof SCREENS.WELCOME>;

export const WelcomeScreen = ({ navigation }: WelcomeScreenProps) => {
  const insets = useSafeAreaInsets();

  const handleEnterApp = () => {
    navigation.replace(SCREENS.ROOT_STACK, { screen: SCREENS.DASHBOARD_STACK });
  };

  return (
    <MainLayout contentContainerStyle={{ paddingTop: insets.top + 36 }}>
      <YStack
        alignItems="center"
        flex={1}
        flexBasis={0}
        justifyContent="center">
        <Image
          source={require('@/assets/images/welcome-background.png')}
          objectFit="contain"
        />
      </YStack>

      <YStack
        alignItems="center"
        flex={1}
        flexBasis={0}
        gap="$4"
        justifyContent="center"
        paddingHorizontal="$6">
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

          {/* TODO: Will replace with data from BE/analytics */}
          <Text variant="secondary" size="small" textAlign="center">
            Join 12.4K+ people using Defi App
          </Text>
        </XStack>

        <YStack paddingHorizontal="$8" gap="$2">
          <Text size="superLarge" weight="bold" textAlign="center">
            Welcome to Defi App
          </Text>
          <Text textAlign="center" variant="secondary">
            Experience decentralized Finance without the complexities of chains,
            bridges, and gas.
          </Text>
        </YStack>
      </YStack>

      <YStack width="$full" flexShrink={0} paddingHorizontal="$6">
        <Button onPress={handleEnterApp}>Enter Defi App</Button>
      </YStack>
    </MainLayout>
  );
};
