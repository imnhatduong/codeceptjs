import { useMemo, useState } from 'react';
import { Spinner, View, XStack, YStack } from 'tamagui';
import { FlashList } from '@shopify/flash-list';

import { Button, DateRangePicker, Text, TransactionItem } from '@/components';
import { FILTER_TIME, TRANSACTION_FILTER_TYPE } from '@/constants';
import { Transaction } from '@/interfaces';
import { formatDateShort, generateDateRange } from '@/utils';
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

  const transactionsByDate = useMemo(() => {
    const result: Record<string, Transaction[]> = {};

    for (const transaction of transactions) {
      const key = new Date(transaction.date).toDateString();

      if (!result[key]) {
        result[key] = [];
      }

      result[key].push(transaction);
    }

    return Object.entries(result).sort(
      ([a], [b]) => new Date(a).getTime() - new Date(b).getTime(),
    );
  }, [transactions]);

  const handleSelectFilterType = (value: string) => {
    setFilteredType(currentFilteredType => {
      if (value === 'All') {
        return [];
      }

      if (currentFilteredType.includes(value)) {
        return currentFilteredType.filter(type => type !== value);
      }

      return [...currentFilteredType, value];
    });
  };

  return (
    <YStack gap="$6">
      <XStack w="$full" gap="$2" alignItems="center">
        <XStack gap="$2" flex={1}>
          {TRANSACTION_FILTER_TYPE.map(({ icon, value }) => {
            const isSelected =
              value === 'All'
                ? !filteredType.length
                : filteredType.includes(value);

            return (
              <Button
                key={value}
                fit
                variant="secondary"
                bg="$white70"
                flex={1}
                minHeight="auto"
                py="$1.5"
                textStyle={{ size: 'small' }}
                {...(isSelected && {
                  bg: '$white60',
                })}
                onPress={() => handleSelectFilterType(value)}>
                {icon}
              </Button>
            );
          })}
        </XStack>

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
          data={transactionsByDate}
          estimatedItemSize={10}
          keyExtractor={item => item[0]}
          ItemSeparatorComponent={() => <View h="$6" />}
          renderItem={({ item: [date, dateTransactions] }) => {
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
                  {dateTransactions.map(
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
                      />
                    ),
                  )}
                </YStack>
              </YStack>
            );
          }}
        />
      )}
    </YStack>
  );
};
