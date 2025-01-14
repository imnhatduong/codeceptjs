import { useMemo, useState } from 'react';
import { Spinner, View, XStack, YStack } from 'tamagui';
import { FlashList } from '@shopify/flash-list';

// Constants
import { FILTER_TIME } from '@/constants';

// Components
import {
  DateRangePicker,
  SwapProgress,
  Text,
  TransactionDayGroup,
  TransactionFilterTypes,
} from '@/components';

// Utils
import { generateDateRange, groupTransactionByDate } from '@/utils';

// APIs
import { useGetTransaction, useSwapRouteFlow } from '@/apis';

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

  const [isOpenTransactionDetail, setIsOpenTransactionDetail] = useState(false);
  const [selectedTransactionId, setSelectedTransactionId] = useState('');
  const { data: routePreview = [], isLoading } = useSwapRouteFlow({
    quoteId: selectedTransactionId,
    enabled: !!selectedTransactionId,
  });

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

  const handleShowTransactionDetail = (id: string) => {
    setSelectedTransactionId(id);
    setIsOpenTransactionDetail(true);
  };

  const handleOpenChangeTransactionDetail = (open: boolean) => {
    if (!open) {
      setSelectedTransactionId(''); // Reset when sheet closes
    }

    setIsOpenTransactionDetail(open);
  };

  const renderContent = () => {
    switch (true) {
      case isLoadingTransactions:
        return <Spinner />;
      case !transactions.length:
        return (
          <Text w="$full" textAlign="center" size="tiny" opacity={0.8}>
            You have no transaction history{'\n'}Your trading activity will
            appear here
          </Text>
        );
      default:
        return (
          <FlashList
            bounces={false}
            showsVerticalScrollIndicator={false}
            data={transactionsByDate}
            estimatedItemSize={10}
            keyExtractor={item => item[0]}
            ItemSeparatorComponent={() => <View h="$6" />}
            renderItem={({ item: [date, dateTransactions] }) => (
              <TransactionDayGroup
                date={date}
                transactions={dateTransactions}
                onPressItem={handleShowTransactionDetail}
              />
            )}
          />
        );
    }
  };

  const routeStatus = routePreview.filter(
    route => route.routeType !== 'FEE',
  )[0];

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

      {renderContent()}

      {isOpenTransactionDetail && (
        <SwapProgress
          isOpen={isOpenTransactionDetail}
          isLoading={isLoading}
          routeStatus={routeStatus}
          onOpenChange={handleOpenChangeTransactionDetail}
        />
      )}
    </YStack>
  );
};
