import { YStack } from 'tamagui';
import { Text } from '@/components';
import { MainLayout } from '@/layouts';

// TODO: implement DepositScreen
export const DepositScreen = ({}) => {
  return (
    <MainLayout>
      <YStack
        w="$full"
        flex={1}
        flexBasis={0}
        px="$6"
        justifyContent="space-between">
        <YStack gap="$2">
          <Text size="extraLarge" weight="bold">
            Deposit crypto
          </Text>
          <Text size="small" opacity={0.8}>
            Select the token you’d like to deposit
          </Text>
        </YStack>
      </YStack>
    </MainLayout>
  );
};
