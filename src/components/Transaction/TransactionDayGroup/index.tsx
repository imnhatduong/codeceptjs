import { YStack } from 'tamagui';
import { Text } from '../../Text';
import { formatDateShort } from '@/utils';
import { Transaction } from '@/interfaces';
import { TransactionItem } from '../TransactionItem';

interface TransactionDayGroupProps {
  date: string;
  transactions: Transaction[];
  onPressItem: (id: string) => void;
}

export const TransactionDayGroup = ({
  date,
  transactions,
  onPressItem,
}: TransactionDayGroupProps) => {
  return (
    <YStack gap="$3">
      <Text weight="medium" opacity={0.8}>
        {formatDateShort(date)}
      </Text>

      <YStack
        borderWidth="$px"
        borderColor="$borderPrimary"
        bg="$white70"
        borderRadius="$xl"
        overflow="hidden">
        {transactions.map(
          (
            {
              id,
              type,
              status,
              date: transactionDate,
              sourceAsset,
              destinationAsset,
            },
            index,
          ) => (
            <TransactionItem
              key={id}
              hasTopBorder={!!index}
              type={type}
              status={status}
              date={transactionDate}
              sourceAsset={sourceAsset}
              destinationAsset={destinationAsset}
              onPress={() => onPressItem?.(id)}
            />
          ),
        )}
      </YStack>
    </YStack>
  );
};
