import { useMemo, useState } from 'react';
import { Spinner, View, XStack, YStack } from 'tamagui';
import { FlashList } from '@shopify/flash-list';

import {
  DateRangePicker,
  TransactionDayGroup,
  TransactionFilterTypes,
} from '@/components';
import { FILTER_TIME } from '@/constants';
import { generateDateRange, groupTransactionByDate } from '@/utils';
import { useGetTransaction } from '@/apis';

interface AssetDetailHistoryProps {
  assetId: string;
}

export const AssetDetailHistory = ({ assetId }: AssetDetailHistoryProps) => {
  const [filteredType, setFilteredType] = useState<string[]>([]);
  const [duration, setDuration] = useState<string>(FILTER_TIME.ALL_TIME);
  const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([
    null,
    null,
  ]);

  const { data: transactions = [], isFetching: isLoadingTransactions } =
    useGetTransaction({
      assets: [assetId],
      actionTypes: filteredType,
      ...generateDateRange(duration, dateRange),
    });

  const transactionsByDate = useMemo(
    () => groupTransactionByDate(transactions),
    [transactions],
  );

  return (
    <YStack gap="$6">
      <XStack w="$full" gap="$2" alignItems="center">
        <TransactionFilterTypes
          selectedTypes={filteredType}
          onSelectTypes={setFilteredType}
        />

        <XStack w="$px" h="$5" bg="$borderPrimary" />

        <DateRangePicker
          duration={duration}
          onSetDuration={setDuration}
          onSetDateRange={setDateRange}
        />
      </XStack>

      {isLoadingTransactions ? (
        <Spinner />
      ) : (
        <FlashList
          bounces={false}
          showsVerticalScrollIndicator={false}
          data={transactionsByDate}
          estimatedItemSize={10}
          keyExtractor={item => item[0]}
          ItemSeparatorComponent={() => <View h="$6" />}
          renderItem={({ item: [date, dateTransactions] }) => (
            <TransactionDayGroup date={date} transactions={dateTransactions} />
          )}
        />
      )}
    </YStack>
  );
};
