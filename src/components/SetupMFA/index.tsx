import { YStack, Image } from 'tamagui';
import { Button } from '../Button';
import { Text } from '../Text';
import { MFAIcon } from '@/icons';

type Props = {
  hasRemindButton?: boolean;
  onRemindMeLater?: () => void;
  setupButtonLabel?: string;
  onSetup: () => void;
};

export const SetupMFA = ({
  hasRemindButton = false,
  onRemindMeLater,
  setupButtonLabel = 'Set up now',
  onSetup,
}: Props) => (
  <YStack flex={1} justifyContent="space-between" px="$6">
    <YStack gap="$2">
      <Text size="extraLarge" weight="bold">
        Set up multi-factor authentication
      </Text>
      <Text size="small" opacity={0.8}>
        Add additional security to keep your funds safe.
      </Text>
      <YStack
        alignItems="center"
        justifyContent="center"
        width="$full"
        py="$8"
        br="$4"
        bw="$px"
        borderColor="$green70"
        bg="$green80"
        mt="$4">
        <Image
          source={require('@/assets/images/bg-grid.png')}
          position="absolute"
        />
        <MFAIcon />
      </YStack>
    </YStack>
    <YStack gap="$2">
      {hasRemindButton && (
        <Button
          testID="remind-me-later-button"
          variant="ghost"
          onPress={onRemindMeLater}>
          Remind me later
        </Button>
      )}
      <YStack width="$full" flexShrink={0}>
        <Button onPress={onSetup}>{setupButtonLabel}</Button>
      </YStack>
    </YStack>
  </YStack>
);
