import { SuccessIcon } from '@/icons';
import { YStack } from 'tamagui';
import { Button } from '../Button';
import { Text } from '../Text';
import { ArrowRight } from '@tamagui/lucide-icons';
import { colors } from '@/themes/colors';

interface DepositSuccessProps {
  confirmText: string;
  showIconConfirm?: boolean;
  description: JSX.Element;
  onConfirm: () => void;
}

export const DepositSuccess = ({
  confirmText,
  showIconConfirm,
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
      <Button
        {...(showIconConfirm && {
          endIcon: <ArrowRight size={16} color={colors.black10} />,
        })}
        onPress={onConfirm}>
        {confirmText}
      </Button>
    </YStack>
  );
};
