import { DegenArenaLayout } from '@/layouts';
import { Button, InputField, Text } from '@/components';
import { YStack } from 'tamagui';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DegenArenaHeader } from './DegenArenaHeader';
import { DegenArenaStackScreenProps } from '@/interfaces';
import { SCREENS } from '@/constants';

const USERNAME_RULES = [
  '3-20 characters',
  'Only letters, numbers, and spaces',
  'No special characters, except (_) and (-)',
];

type DegenArenaCreateUserScreenProps = DegenArenaStackScreenProps<
  typeof SCREENS.DEGEN_ARENA_CREATE_USER
>;

export const DegenArenaCreateUserScreen = ({
  navigation,
}: DegenArenaCreateUserScreenProps) => {
  const insets = useSafeAreaInsets();

  const handleClose = () => {
    navigation.navigate(SCREENS.BOTTOM_TAB);
  };

  const handleCreateUser = () => {
    navigation.navigate(SCREENS.DEGEN_ARENA_REFERRAL_CODE);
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
        <YStack gap="$4">
          <Text weight="bold" size="extraLarge">
            Create your username
          </Text>
          <InputField
            size="small"
            placeholder="Enter a username..."
            frameProps={{
              borderColor: '$white70',
              bg: '$white70',
            }}
          />
          {USERNAME_RULES.map(rule => (
            <Text key={rule} opacity={0.8} size="small">
              • {rule}
            </Text>
          ))}
        </YStack>

        <Button onPress={handleCreateUser}>Create username</Button>
      </YStack>
    </DegenArenaLayout>
  );
};
