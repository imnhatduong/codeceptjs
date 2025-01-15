import { DegenArenaLayout } from '@/layouts';
import { Spinner, YStack } from 'tamagui';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DegenArenaStackScreenProps } from '@/interfaces';
import { SCREENS } from '@/constants';
import { Text } from '@/components';
import { useSuspenseIsUserEnrolledInArena } from '@/apis/points';

type DegenArenaWelcomeScreenProps = DegenArenaStackScreenProps<
  typeof SCREENS.DEGEN_ARENA_WELCOME
>;

export const DegenArenaWelcomeScreen = ({
  navigation,
}: DegenArenaWelcomeScreenProps) => {
  const insets = useSafeAreaInsets();

  const { data: isUserEnrolledInArena, isLoading: isEnrolledLoading } =
    useSuspenseIsUserEnrolledInArena();

  const handleNavigate = () => {
    if (isEnrolledLoading) return;

    navigation.replace(
      isUserEnrolledInArena
        ? SCREENS.DEGEN_ARENA_DASHBOARD
        : SCREENS.DEGEN_ARENA_TERMS_CONDITIONS,
    );
  };

  return (
    <DegenArenaLayout hasBlurBackground={false}>
      <YStack
        pb={insets.bottom + 24}
        px="$6"
        w="$full"
        flex={1}
        justifyContent="center"
        alignItems="center"
        onPress={handleNavigate}>
        {isEnrolledLoading ? (
          <Spinner />
        ) : (
          <Text weight="bold">Press anywhere to get started</Text>
        )}
      </YStack>
    </DegenArenaLayout>
  );
};
