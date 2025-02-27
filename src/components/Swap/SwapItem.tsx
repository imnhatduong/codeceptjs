import { useCallback, useEffect, useMemo, useState } from 'react';

// Logic
import { getHintValue, getReadOnlyValue } from '@/utils/swap';
import {
  useAccountPortfolio,
  useGetWallets,
  useSearchAssetTokens,
} from '@/apis';
import {
  formatAccountWallets,
  sortByPopularAssetIds,
  formatAmountValue,
} from '@/utils';

// Constants
import { DEFAULT_CHAIN_LIST } from '@/constants';

// Components
import { XStack, YStack, Image, debounce } from 'tamagui';
import { TouchableOpacity } from 'react-native';
import { InputField } from '../InputField';
import { TokenSelection } from '../TokenSelection';
import { Text } from '../Text';
import { Sheet } from '../Sheet';
import { ArrowLeftRight, ChevronDown } from '@tamagui/lucide-icons';
import { Button } from '../Button';

// Interfaces
import { AssetDetailsResult, Quote } from '@defi-app/sdk';

type Props = {
  hasSwapUSD?: boolean;
  readOnly?: boolean;
  isPending?: boolean;
  isShowKeyboardToolbar?: boolean;
  quickInputAmount?: number;
  selectedToken?: AssetDetailsResult;
  quote?: Quote | null;
  onSelectToken: (tokenId: string, chainId?: string) => void;
  onValueChange?: (value: number) => void;
  onQuickInputChange?: (value: number) => void;
};

export const SwapItem = ({
  hasSwapUSD = false,
  readOnly = false,
  isShowKeyboardToolbar = false,
  selectedToken,
  quickInputAmount = 0,
  quote,
  onValueChange,
  onQuickInputChange,
  onSelectToken,
}: Props) => {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [selectedChain, setSelectedChain] = useState(DEFAULT_CHAIN_LIST[0]);
  const [query, setQuery] = useState('');
  const [inputValue, setInputValue] = useState<string | number>('');
  const [showUSD, setShowUSD] = useState(false);
  const [cursorPosition, setCursorPosition] = useState<
    { start: number; end: number } | undefined
  >();

  const { data: wallets } = useGetWallets();
  const accounts = formatAccountWallets(wallets || []);
  const { data: portfolio = [] } = useAccountPortfolio({
    evmAddress: accounts.evmAddress || '',
    solanaAddress: accounts.solanaAddress || '',
  });

  const { data = [], isPending } = useSearchAssetTokens(
    query,
    selectedChain?.chainId?.toString() || '',
  );

  const dataTransformed = useMemo(() => sortByPopularAssetIds(data), [data]);
  const filteredPortfolio = useMemo(
    () =>
      portfolio.filter(
        token =>
          !query ||
          token.name.toLowerCase().includes(query.toLowerCase()) ||
          token.symbol.toLowerCase().includes(query.toLowerCase()),
      ),
    [portfolio, query],
  );

  const debouncedChangeInput = useMemo(
    () => (onValueChange ? debounce(onValueChange, 500) : null),
    [onValueChange],
  );

  useEffect(() => {
    if (quickInputAmount > 0) {
      setInputValue(quickInputAmount);
      onValueChange?.(quickInputAmount);
      setShowUSD(false);
      onQuickInputChange?.(0);
    }
  }, [onQuickInputChange, onValueChange, quickInputAmount]);

  const handleInputValueChange = (value: string) => {
    const tokenAmount = showUSD
      ? Number(value) / (selectedToken?.marketData.currentPriceUsd ?? 0)
      : Number(value);

    setInputValue(value);
    debouncedChangeInput?.(Number.isNaN(tokenAmount) ? 0 : tokenAmount);
  };

  const handleToggleUSD = () => {
    const isShowUSD = !showUSD;
    const convertedInputValue = isShowUSD
      ? Number(inputValue) * (selectedToken?.marketData.currentPriceUsd ?? 0)
      : Number(inputValue) / (selectedToken?.marketData.currentPriceUsd ?? 0);

    setShowUSD(isShowUSD);
    setInputValue(
      Number.isNaN(convertedInputValue) ? '' : convertedInputValue.toString(),
    );
  };

  const handleOpenSelectToken = useCallback(() => setIsSheetOpen(true), []);

  const handleCloseSheet = useCallback(() => setIsSheetOpen(false), []);

  const handleSelectToken = useCallback(
    (tokenId: string) => {
      onSelectToken(tokenId, selectedChain?.chainId?.toString());
      handleCloseSheet();
    },
    [onSelectToken, selectedChain?.chainId, handleCloseSheet],
  );

  const handleClearSearch = useCallback(() => setQuery(''), []);

  const readOnlyValue = useMemo(
    () => (quote ? getReadOnlyValue(quote) : 0),
    [quote],
  );

  const hintValue = useMemo(() => {
    const hint = getHintValue({
      showUSD,
      inputValue,
      readOnly,
      selectedToken,
      quote,
    });

    if (!hint) {
      return '--';
    }

    if (readOnly) {
      formatAmountValue(hint);
    }

    return formatAmountValue(hint, !showUSD);
  }, [inputValue, readOnly, selectedToken, showUSD, quote]);

  const handleBlur = () => {
    setCursorPosition({ start: 0, end: 0 });
  };

  return (
    <YStack w="$full">
      {isSheetOpen && (
        <Sheet
          isOpen={isSheetOpen}
          moveOnKeyboardChange={false}
          snapPoints={[92]}
          onOpenChange={setIsSheetOpen}>
          <TokenSelection
            selectedChain={selectedChain.name}
            tokens={dataTransformed}
            portfolioAssetDetail={filteredPortfolio}
            onSearch={setQuery}
            isLoading={isPending}
            value={query}
            hideChainList
            onSelectChain={setSelectedChain}
            onSelectToken={handleSelectToken}
            onClearSearch={handleClearSearch}
          />
        </Sheet>
      )}
      <TouchableOpacity
        testID={
          readOnly ? 'output-select-token-button' : 'input-select-token-button'
        }
        onPress={handleOpenSelectToken}>
        <XStack
          alignItems="center"
          justifyContent="space-between"
          py="$4"
          px="$5"
          borderTopLeftRadius="$4"
          borderTopRightRadius="$4"
          bg="$green50">
          {selectedToken ? (
            <XStack gap="$3" alignItems="center" flex={1}>
              <YStack
                justifyContent="space-between"
                alignItems="center"
                bg="$green70"
                w="$6"
                h="$6"
                br="$circle">
                <Image
                  source={{ uri: selectedToken.image.small }}
                  w="$6"
                  h="$6"
                  borderRadius="$full"
                />
              </YStack>
              <Text weight="medium" textTransform="uppercase">
                {selectedToken.symbol}
              </Text>
            </XStack>
          ) : (
            <Text>Select token</Text>
          )}
          <ChevronDown size={20} />
        </XStack>
      </TouchableOpacity>

      <XStack
        justifyContent="space-between"
        alignItems="center"
        mt="$0.5"
        borderBottomLeftRadius="$4"
        borderBottomRightRadius="$4"
        bg="$green50">
        <YStack flex={1}>
          <InputField
            testID={readOnly ? 'output-amount-input' : 'input-amount-input'}
            size="large"
            disabled={readOnly}
            fontFamily="$heading"
            hintTextProps={{
              weight: 'medium',
              variant: 'default',
              opacity: 0.5,
              mt: '$px',
            }}
            frameProps={{
              bg: 'transparent',
              bw: 0,
              mt: '$px',
            }}
            maxHeight="$6"
            keyboardType="decimal-pad"
            inputMode="decimal"
            placeholder="0"
            value={readOnly ? readOnlyValue.toString() : inputValue.toString()}
            {...(showUSD && {
              prefix: '$',
            })}
            {...(!isShowKeyboardToolbar && {
              returnKeyType: 'done',
            })}
            maxLength={20}
            hintText={hintValue.toString() || ''}
            onChangeText={handleInputValueChange}
            selection={cursorPosition}
            onFocus={() => setCursorPosition(undefined)}
            onBlur={handleBlur}
          />
        </YStack>
        {hasSwapUSD && (
          <XStack p="$4">
            <Button
              borderColor="$green25"
              bw={1}
              bg="#0F241D"
              variant="ghost"
              py="$2"
              fit
              borderRadius="$8"
              disabled={!selectedToken}
              onPress={handleToggleUSD}
              startIcon={<ArrowLeftRight size={14} />}
              px="$4"
              gap="$1"
              textStyle={{
                weight: 'medium',
                textTransform: 'uppercase',
                adjustsFontSizeToFit: true,
              }}>
              {showUSD || !selectedToken ? selectedToken?.symbol : 'USD'}
            </Button>
          </XStack>
        )}
      </XStack>
    </YStack>
  );
};
