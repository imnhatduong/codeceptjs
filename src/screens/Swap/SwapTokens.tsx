import { useCallback, useEffect, useMemo, useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { useShallow } from 'zustand/react/shallow';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Interfaces
import { SwapStackScreenProps } from '@/interfaces';
import {
  ChainId,
  PortfolioAsset,
  PortfolioAssetDetails,
  QuoteStatus,
} from '@defi-app/sdk';

// Logic
import {
  useGetUserDefiProfile,
  useAccountPortfolioCache,
  useDefiAccountPortfolio,
  useAccountChain,
  useGetWallets,
  useGetDefiTokenDetails,
  useAccountPortfolio,
} from '@/apis';

// Constants
import {
  MAX_COUNTDOWN_TIME,
  MINIMUM_SWAP_AMOUNT_USD,
  SCREENS,
} from '@/constants';

// Components
import { XStack, YStack } from 'tamagui';
import { ArrowDownUp, Settings2 } from '@tamagui/lucide-icons';
import { Button, SwapItem, Text, TransactionSetting } from '@/components';
import { SwapRouting } from './SwapRouting';

// Stores
import { useSwapStore } from '@/stores';

// APIs
import { usePreconfirmQuote, useSwapRoute, useSwapRouteFlow } from '@/apis';

// Utils
import {
  getQuoteStatusMessage,
  swapErrorClassification,
  SwapErrorType,
} from '@/utils/swap';
import { formatAccountWallets, limitDecimals } from '@/utils';
import { useAccount, useHasSolanaWallet } from '@/hooks';
import { AutoFillAmount } from '@/components/AutoFillAmount';

type SwapTokensScreenProps = SwapStackScreenProps<typeof SCREENS.SWAP_TOKEN>;

export const SwapTokensScreen = ({
  navigation,
  route: { params },
}: SwapTokensScreenProps) => {
  const insets = useSafeAreaInsets();

  const [inputValue, setInputValue] = useState(0);
  const [inputTokenId, setInputTokenId] = useState('');
  const [outputTokenId, setOutputTokenId] = useState(params?.outputToken || '');
  const [inputTokenSelectedChain, setInputTokenSelectedChain] = useState<
    string | null
  >(null);
  const { data: user } = useGetUserDefiProfile();
  const hasSolanaWallet = useHasSolanaWallet();

  const [setCurrentQuote, setRoutePreview] = useSwapStore(
    useShallow(state => [state.setCurrentQuote, state.setRoutePreview]),
  );
  const { isEoa } = useAccount();
  const [quickInputAmount, setQuickInputAmount] = useState(0);

  /**
   * Prevent external wallet from accessing the swap
   * Remove when the swap feature with external wallet is ready
   */
  const { data: wallets } = useGetWallets();

  const hasExternalWallet = wallets
    ?.filter(wallet => wallet.isActive)
    ?.some(wallet => !wallet.isEmbedded);

  /**
   */

  const [showSetting, setShowSetting] = useState(false);
  const { data: portfolioCombined } = useDefiAccountPortfolio();
  const { mutate: updatePortfolioCache, isPending: isUpdatingPortfolioCache } =
    useAccountPortfolioCache();
  const accounts = formatAccountWallets(wallets || []);
  const { data: portfolioDetails = [] } = useAccountPortfolio({
    evmAddress: accounts.evmAddress || '',
    solanaAddress: accounts.solanaAddress || '',
  });
  const { mutate: preconfirmQuote } = usePreconfirmQuote();
  const { data: { asset: inputToken = undefined } = {} } =
    useGetDefiTokenDetails(inputTokenId);
  const { data: { asset: outputToken = undefined } = {} } =
    useGetDefiTokenDetails(outputTokenId);

  const { data: currentChain } = useAccountChain();

  const walletCurrentSvmChainId = currentChain?.svm?.id.toString();

  const portfolioAssets = (
    isEoa ? portfolioDetails : portfolioCombined?.assets
  ) as (PortfolioAsset | PortfolioAssetDetails)[] | undefined;

  const portfolioInputAsset = portfolioAssets?.find(
    asset =>
      asset.id === inputTokenId &&
      (!inputTokenSelectedChain ||
        !('chain_id' in asset) ||
        inputTokenSelectedChain === asset.chain_id ||
        (hasSolanaWallet && asset.chain_id === ChainId.Solana.toString())),
  );

  const fromTokenAddress = isEoa
    ? // If the wallet doesn't have the asset, we can't rely on getting the address from it
      (portfolioInputAsset &&
        'contract_address' in portfolioInputAsset &&
        // Do not use the address if it is a Solana asset, the glued flow is just for EVM
        portfolioInputAsset.chain_id !== ChainId.Solana.toString() &&
        portfolioInputAsset.contract_address) ||
      // So we fall back to searching in the addresses array for the appropriate chain
      inputToken?.addresses.find(
        addressInfo =>
          addressInfo.chainId === inputTokenSelectedChain ||
          addressInfo.chainId === walletCurrentSvmChainId,
      )?.address ||
      undefined
    : undefined;

  const {
    data: quotes,
    isFetching: quoteFetching,
    refetch: refetchQuote,
    error: quoteError,
  } = useSwapRoute({
    fromToken: inputTokenId || '',
    toToken: outputTokenId || '',
    fromTokenAddress,
    amount: inputValue.toString(),
    fromChainId: inputTokenSelectedChain || undefined,
    slippage: user?.slippage || undefined,
    enabled: false,
  });

  const quote = quotes && (quotes.best || quotes.fastest || quotes.cheapest);
  const { data: routePreview = [], isFetching: isFlowFetching } =
    useSwapRouteFlow({
      quoteId: quote?.id,
      enabled: !!portfolioInputAsset,
    });

  useEffect(() => {
    const quoteId = quote?.id;
    if (quoteId) {
      preconfirmQuote(quoteId);
    }
  }, [preconfirmQuote, quote?.id]);

  // Get asset details to display current value exactly
  const handleSelectInputToken = useCallback(
    (tokenId: string, chainId?: string) => {
      setInputTokenId(tokenId);
      setInputValue(0);
      if (chainId) setInputTokenSelectedChain(chainId);
    },
    [],
  );

  const handleSelectOutputToken = useCallback((tokenId: string) => {
    setOutputTokenId(tokenId);
    updatePortfolioCache();
  }, []);

  const debouncedInputValue =
    (inputToken?.marketData.currentPriceUsd || 0) *
    Number.parseFloat(inputValue.toString());

  const isBelowMinAmount =
    // The value will be 0 if the user hasn't selected an input asset yet
    debouncedInputValue < MINIMUM_SWAP_AMOUNT_USD;
  const minimumTokenAmount = inputToken
    ? (MINIMUM_SWAP_AMOUNT_USD / inputToken.marketData.currentPriceUsd) * 1.001 // Buffer amount to ensure it is above the minimum
    : '';
  const isShowKeyboardToolbar = !!inputTokenId;

  // Prefetch swap information every 60 seconds to get the latest value
  useEffect(() => {
    if (
      !inputTokenId ||
      !outputTokenId ||
      !inputValue ||
      isBelowMinAmount ||
      inputTokenId === outputTokenId ||
      isUpdatingPortfolioCache
    )
      return;

    refetchQuote();
    const intervalId = setInterval(refetchQuote, MAX_COUNTDOWN_TIME * 1000);
    return () => clearInterval(intervalId);
  }, [
    user?.slippage,
    inputTokenId,
    inputValue,
    isBelowMinAmount,
    outputTokenId,
    refetchQuote,
    isUpdatingPortfolioCache,
  ]);

  // Prefill output token
  useEffect(() => {
    if (params?.outputToken) {
      handleSelectOutputToken(params.outputToken);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params?.outputToken]);

  const handleSwap = async () => {
    if (!quote) return;

    setCurrentQuote(quote);
    setRoutePreview(routePreview);
    navigation.navigate(SCREENS.SWAP_IN_PROGRESS);
  };

  const handleShowSetting = () => {
    setShowSetting(true);
  };

  const handleSwitchAssets = useCallback(() => {
    setInputTokenId(outputTokenId);
    setOutputTokenId(inputTokenId);
    setInputValue(0);
  }, [inputTokenId, outputTokenId]);

  const isAmountValid = inputValue > 0;

  const swappingDisabled =
    quoteFetching ||
    isFlowFetching ||
    !isAmountValid ||
    !quote ||
    (!quote.id &&
      !(
        quote.status === QuoteStatus.MISSING_SVM_ADDRESS ||
        quote.status === QuoteStatus.MISSING_EVM_ADDRESS
      )) ||
    Number.parseFloat(portfolioInputAsset?.amount || '') < Number(inputValue) ||
    isBelowMinAmount;

  const swapError = useMemo(() => {
    if (quoteError) {
      const swapErrorType = swapErrorClassification(quoteError);

      if (swapErrorType === SwapErrorType.ROUTING_FAIL) {
        return 'No route found - increase swap amount or retry';
      }

      return quoteError.message;
    }

    if (quote && !quote.id) {
      return getQuoteStatusMessage(quote.status as QuoteStatus);
    }

    // If the user hasn't selected an input token yet, the value will always be $0 and there's no point in showing an
    // error
    if (isBelowMinAmount && inputTokenId && inputToken && inputValue > 0) {
      return `Minimum amount to swap is $${MINIMUM_SWAP_AMOUNT_USD} or ${limitDecimals(minimumTokenAmount.toString(), 6)} ${inputToken.symbol.toUpperCase()}`;
    }
    return null;
  }, [
    inputToken,
    inputTokenId,
    inputValue,
    isBelowMinAmount,
    minimumTokenAmount,
    quote,
    quoteError,
  ]);

  const handleAutoFill = useCallback(
    (percent: number) => {
      const amount =
        Number.parseFloat(portfolioInputAsset?.amount || '') * percent;

      setQuickInputAmount(amount);
    },
    [portfolioInputAsset?.amount],
  );

  return (
    <>
      <YStack flex={1} bg="$primary" pb={insets.bottom + 24}>
        {hasExternalWallet ? (
          <XStack
            mt="$4"
            bg="$orange40"
            p="$4"
            mx="$6"
            borderRadius="$4"
            bw={1}
            borderColor="$orange30">
            <Text>
              External wallet swaps are not supported on the mobile app. Please
              use the web app to complete your swap.
            </Text>
          </XStack>
        ) : (
          <YStack flex={1} w="$full" px="$6">
            <YStack flex={1} w="$full" gap="$4">
              <SwapItem
                key={inputTokenId}
                hasSwapUSD
                isShowKeyboardToolbar={isShowKeyboardToolbar}
                selectedToken={inputToken}
                quote={quote}
                quickInputAmount={quickInputAmount}
                onQuickInputChange={setQuickInputAmount}
                onSelectToken={handleSelectInputToken}
                onValueChange={setInputValue}
              />
              <YStack w="$full" justifyContent="center" alignItems="center">
                <XStack
                  w="$10"
                  h="$10"
                  justifyContent="center"
                  alignItems="center"
                  t={-24}
                  borderRadius="$circle"
                  bg="$primary"
                  zIndex="$1"
                  position="absolute">
                  <TouchableOpacity onPress={handleSwitchAssets}>
                    <ArrowDownUp size={20} />
                  </TouchableOpacity>
                </XStack>
              </YStack>
              <XStack mt={-12} alignItems="stretch">
                <SwapItem
                  key={outputTokenId}
                  selectedToken={outputToken}
                  readOnly
                  isPending={quoteFetching || isFlowFetching}
                  quote={quote}
                  onSelectToken={handleSelectOutputToken}
                />
              </XStack>

              {swapError && (
                <XStack
                  testID="swap-error-message"
                  mt="$4"
                  bg="$orange40"
                  p="$4"
                  borderRadius="$4"
                  bw={1}
                  borderColor="$orange30">
                  <Text size="small">{swapError}</Text>
                </XStack>
              )}
            </YStack>

            <YStack flexShrink={0} gap="$4">
              {routePreview && quote ? (
                <>
                  {!swapError && (
                    <SwapRouting routePreview={routePreview} quote={quote} />
                  )}
                  <YStack alignContent="center" justifyContent="center">
                    <Button disabled={swappingDisabled} onPress={handleSwap}>
                      <Text
                        weight="bold"
                        color={swappingDisabled ? '$green85' : '$black10'}>
                        Swap
                      </Text>
                    </Button>
                    <TouchableOpacity
                      style={{
                        position: 'absolute',
                        top: 0,
                        bottom: 0,
                        right: 0,
                        zIndex: 1,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                      onPress={handleShowSetting}>
                      <XStack
                        px="$4"
                        borderLeftWidth="$px"
                        borderLeftColor="$green85">
                        <Settings2
                          size={20}
                          color={swappingDisabled ? 'white' : '$black10'}
                        />
                      </XStack>
                    </TouchableOpacity>
                  </YStack>
                </>
              ) : (
                <XStack>
                  <Button disabled isLoading={quoteFetching || isFlowFetching}>
                    <Text weight="bold" color="$green85">
                      Select a token
                    </Text>
                  </Button>
                  <XStack
                    top={0}
                    bottom={0}
                    right={0}
                    alignItems="center"
                    justifyContent="center"
                    gap="$1"
                    zIndex={1}
                    position="absolute"
                    onPress={handleShowSetting}>
                    <XStack
                      px="$4"
                      borderLeftWidth="$px"
                      borderLeftColor="$green85">
                      <Settings2 size={20} />
                    </XStack>
                  </XStack>
                </XStack>
              )}
            </YStack>
          </YStack>
        )}
      </YStack>
      {showSetting && (
        <TransactionSetting
          isOpen={showSetting}
          onOpenChange={setShowSetting}
        />
      )}
      {isShowKeyboardToolbar && <AutoFillAmount onAutoFill={handleAutoFill} />}
    </>
  );
};
