import { SuccessIcon } from '@/icons';
import { YStack } from 'tamagui';
import { Button } from '../Button';
import { Text } from '../Text';

interface DepositSuccessProps {
  confirmText: string;
  description: JSX.Element;
  onConfirm: () => void;
}

export const DepositSuccess = ({
  confirmText,
  description,
  onConfirm,
}: DepositSuccessProps) => {
  return (
    <YStack
      flex={1}
      w="$full"
      alignItems="center"
      justifyContent="space-between"
      px="$6">
      <YStack flex={1} alignItems="center" justifyContent="center">
        <SuccessIcon />
        <Text size="ultraLarge" weight="bold" mt="$6" mb="$3">
          Deposit successful
        </Text>
        {description}
      </YStack>
      <Button onPress={onConfirm}>{confirmText}</Button>
    </YStack>
  );
};
