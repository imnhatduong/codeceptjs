import { useCallback, useMemo, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list';
import { History, Repeat, Search, X } from '@tamagui/lucide-icons';
import {
  Spinner,
  Stack,
  useDebounceValue,
  View,
  XStack,
  YStack,
} from 'tamagui';

// Constants
import {
  BOTTOM_TAB_HEIGHT,
  DEFAULT_CHAIN_LIST,
  HEADER_HEIGHT,
  SCREENS,
  STATUS_BAR_SPACE,
} from '@/constants';

// Utils
import {
  convertDateOnly,
  groupTransactionByDate,
  SCREEN_HEIGHT,
  sortByPopularAssetIds,
} from '@/utils';

// Components
import {
  Text,
  DateInputWithLabel,
  TransactionDayGroup,
  TransactionFilterTypes,
  TokenSelection,
  Sheet,
  SwapProgress,
  Button,
} from '@/components';
import { MainLayout } from '@/layouts';

// APIs
import {
  useGetTransaction,
  useSearchAssetTokens,
  useSwapRouteFlow,
} from '@/apis';
import { BottomTabScreenNavigationProps } from '@/interfaces';

type HistoryScreenProps = BottomTabScreenNavigationProps<
  typeof SCREENS.HISTORY
>;

export const HistoryScreen = ({ navigation }: HistoryScreenProps) => {
  const insets = useSafeAreaInsets();

  const [isOpenTokenSelection, setIsOpenTokenSelection] = useState(false);
  const [selectedChain, setSelectedChain] = useState(DEFAULT_CHAIN_LIST[0]);
  const [selectedAsset, setSelectedAsset] = useState<{
    symbol: string;
    name: string;
  }>({ symbol: '', name: '' });
  const [filteredType, setFilteredType] = useState<string[]>([]);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [query, setQuery] = useState('');
  const [dateError, setDateError] = useState(false);

  const [isOpenTransactionDetail, setIsOpenTransactionDetail] = useState(false);
  const [selectedTransactionId, setSelectedTransactionId] = useState('');
  const { data: routePreview = [], isLoading } = useSwapRouteFlow({
    quoteId: selectedTransactionId,
    enabled: !!selectedTransactionId,
  });

  const debounceQuery = useDebounceValue(query, 300);

  const {
    data: transactions = [],
    isFetching: isLoadingTransactions,
    refetch,
  } = useGetTransaction({
    assets: [selectedAsset.symbol],
    actionTypes: filteredType,
    startDate: startDate ? convertDateOnly(startDate) : undefined,
    endDate: endDate ? convertDateOnly(endDate) : undefined,
  });

  const { data: assetTokens = [], isPending: isLoadingAssetTokens } =
    useSearchAssetTokens(
      debounceQuery || '',
      selectedChain.chainId?.toString() || '',
    );

  const dataTransformed = useMemo(
    () => sortByPopularAssetIds(assetTokens),
    [assetTokens],
  );

  const transactionsByDate = useMemo(
    () => groupTransactionByDate(transactions),
    [transactions],
  );

  const hasSelectedAsset = !!selectedAsset.name;

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch]),
  );

  // Add this function to validate dates
  const validateDates = (start: Date | null, end: Date | null) => {
    if (start && end && start > end) {
      return setDateError(true);
    }

    return setDateError(false);
  };

  const handleSelectToken = (symbol: string, name: string) => {
    setSelectedAsset({ symbol, name });
    setIsOpenTokenSelection(false);
  };

  const handleStartDateChange = (date: Date | null) => {
    setStartDate(date);
    validateDates(date, endDate);
  };

  const handleEndDateChange = (date: Date | null) => {
    setEndDate(date);
    validateDates(startDate, date);
  };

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

  const handleMakeASwap = () => {
    navigation.navigate(SCREENS.SWAP_STACK);
  };

  const handleToggleSearchAsset = () => {
    hasSelectedAsset
      ? setSelectedAsset({
          symbol: '',
          name: '',
        })
      : setIsOpenTokenSelection(true);
  };

  const renderContent = () => {
    if (isLoadingTransactions) {
      return <Spinner />;
    }

    if (!transactions.length) {
      return (
        <YStack flex={1} justifyContent="center" alignItems="center" gap="$6">
          <Stack
            w="$20"
            h="$20"
            alignItems="center"
            justifyContent="center"
            backgroundColor="$white60"
            borderRadius="$full">
            <History size="$12" />
          </Stack>
          <YStack gap="$2" alignItems="center">
            <Text size="large" weight="bold">
              You have no transaction history
            </Text>
            <Text size="medium" opacity={0.8}>
              Your trading activity will appear here
            </Text>
          </YStack>
          <Button
            startIcon={<Repeat size="$5" color="$black10" />}
            textStyle={{ color: '$black10' }}
            height={52}
            maw={164}
            onPress={handleMakeASwap}>
            Make a swap
          </Button>
        </YStack>
      );
    }

    return (
      <FlashList
        bounces={false}
        data={transactionsByDate}
        showsVerticalScrollIndicator={false}
        estimatedItemSize={10}
        keyExtractor={item => item[0]}
        ItemSeparatorComponent={() => <View h="$6" />}
        contentContainerStyle={{
          paddingBottom: 24,
        }}
        renderItem={({ item: [date, dateTransactions] }) => (
          <TransactionDayGroup
            date={date}
            transactions={dateTransactions}
            onPressItem={handleShowTransactionDetail}
          />
        )}
      />
    );
  };

  return (
    <MainLayout
      contentContainerStyle={{
        paddingBottom: 0,
        height:
          SCREEN_HEIGHT -
          HEADER_HEIGHT -
          BOTTOM_TAB_HEIGHT -
          insets.top -
          STATUS_BAR_SPACE,
      }}>
      <YStack flex={1} w="$full" px="$6" gap="$4">
        <YStack bg="$white70" br="$5" bw="$px" borderColor="$borderPrimary">
          <XStack
            px="$4"
            py="$3"
            borderBottomWidth="$px"
            borderBottomColor="$borderPrimary"
            alignItems="center"
            justifyContent="space-between"
            {...(!hasSelectedAsset && { onPress: handleToggleSearchAsset })}>
            <YStack gap="$1">
              <Text size="tiny">Assets</Text>
              <Text size="small" opacity={hasSelectedAsset ? 1 : 0.25}>
                {hasSelectedAsset ? selectedAsset.name : 'Search Assets'}
              </Text>
            </YStack>

            <View
              w="$8"
              h="$8"
              alignItems="center"
              justifyContent="center"
              br="$full"
              bg="$white60"
              {...(hasSelectedAsset && { onPress: handleToggleSearchAsset })}>
              {hasSelectedAsset ? <X size={16} /> : <Search size={16} />}
            </View>
          </XStack>

          <XStack w="$full" gap="$4" alignItems="center" px="$4" py="$3">
            <DateInputWithLabel
              label="Start date"
              placeholder="Add dates"
              selectedDate={startDate}
              onDateChange={handleStartDateChange}
            />
            <View h="$6" w="$px" bg="$borderPrimary" />
            <DateInputWithLabel
              label="End date"
              placeholder="Add dates"
              selectedDate={endDate}
              onDateChange={handleEndDateChange}
            />
          </XStack>
          {dateError && (
            <Text w="$full" size="tiny" variant="error" px="$4" pb="$3">
              Start date must be before end date
            </Text>
          )}
        </YStack>
        <XStack>
          <TransactionFilterTypes
            selectedTypes={filteredType}
            onSelectTypes={setFilteredType}
          />
        </XStack>

        {renderContent()}

        {isOpenTokenSelection && (
          <Sheet
            hasHandle
            isOpen={isOpenTokenSelection}
            snapPoints={[92]}
            onOpenChange={setIsOpenTokenSelection}>
            <TokenSelection
              tokens={dataTransformed}
              value={query}
              isLoading={isLoadingAssetTokens}
              hideChainList
              selectedChain={selectedChain.name}
              onSelectChain={setSelectedChain}
              onSelectToken={handleSelectToken}
              onSearch={setQuery}
            />
          </Sheet>
        )}

        {isOpenTransactionDetail && !!routePreview.length && (
          <SwapProgress
            isOpen={isOpenTransactionDetail}
            isLoading={isLoading}
            routes={routePreview}
            onOpenChange={handleOpenChangeTransactionDetail}
          />
        )}
      </YStack>
    </MainLayout>
  );
};
