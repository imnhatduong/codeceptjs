import { Dialog, YStack } from 'tamagui';
import { Text } from '../Text';
import { Button } from '../Button';

type Props = {
  open: boolean;
  title?: string;
  message?: string;
  isLoading?: boolean;
  buttonLabel: string;
  onPress: () => void;
};

export const DialogBase = ({
  open,
  title,
  isLoading,
  message,
  buttonLabel,
  onPress,
}: Props) => (
  <Dialog open={open}>
    <Dialog.Portal>
      <Dialog.Overlay key="overlay" opacity={0.4} />

      <Dialog.Content p="$4" w="$full">
        <YStack
          bg="$white60"
          p="$6"
          borderRadius="$4"
          borderWidth={1}
          borderColor="$borderPrimary">
          <Text weight="medium" size="large">
            {title}
          </Text>
          <Text mt="$3" mb="$9" size="tiny">
            {message}
          </Text>
          <Button fit onPress={onPress} isLoading={isLoading}>
            {buttonLabel}
          </Button>
        </YStack>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog>
);
