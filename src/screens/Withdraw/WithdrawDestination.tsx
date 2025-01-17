import { useEffect, useMemo, useState } from 'react';
import { XStack, YStack } from 'tamagui';
import { useForm, Controller } from 'react-hook-form';
import { useShallow } from 'zustand/react/shallow';
import { ChainId, PortfolioAsset } from '@defi-app/sdk/index';

// Components
import { MainLayout } from '@/layouts';
import {
  Button,
  ChainSelect,
  InputField,
  Text,
  WithDrawAmount,
} from '@/components';
import { SwapInfo } from '@/components/Swap/SwapInfo';
import { Alert } from 'react-native';

// Constants
import {
  CHAINS_ALL,
  SCREENS,
  SOLANA_CHAIN_ID,
  SUPPORTED_CHAINS,
} from '@/constants';
import { WithdrawStackScreenProps } from '@/interfaces';

// Utils
import { TriangleAlert } from '@tamagui/lucide-icons';
import {
  formatAccountWallets,
  getChainName,
  isSolanaChainId,
  validateEthereumAddress,
  validateSolanaAddress,
} from '@/utils';
import { useBiometric } from '@/hooks';

// APIs
import {
  useAccountPortfolio,
  useGetDefiTokenDetails,
  useGetWallets,
  usePreconfirmQuote,
  usePrefetchTransferQuote,
  useSwapRouteFlow,
  useTransferRoute,
} from '@/apis';

// Store
import { useAuthStore, useWithdrawStore } from '@/stores';

type WithdrawDestinationProps = WithdrawStackScreenProps<
  typeof SCREENS.WITHDRAW_DESTINATION
>;

interface WithDrawForm {
  address: string;
  network: ChainId | null;
  amount: string;
}

export const WithdrawDestination = ({
  navigation,
  route,
}: WithdrawDestinationProps) => {
  const token = route.params?.token || '';

  const { data: dataTokenDetails } = useGetDefiTokenDetails(token);

  const { data: wallets } = useGetWallets();
  const { evmAddress, solanaAddress } = formatAccountWallets(wallets || []);

  const { data: portfolioAssetDetail } = useAccountPortfolio({
    evmAddress: evmAddress || '',
    solanaAddress: solanaAddress || '',
  });
  const [isEnabledBiometric] = useAuthStore(state => [
    state.isEnabledBiometric,
  ]);
  const { biometricValidation } = useBiometric();

  const { mutate: prefetchTransferQuote } = usePrefetchTransferQuote();

  const { mutate: preconfirmQuote } = usePreconfirmQuote();

  const usdPrice = dataTokenDetails?.asset?.marketData.currentPriceUsd || 1;

  const selectedAssetDetails = useMemo(
    () => portfolioAssetDetail?.find(item => item?.id === token),
    [portfolioAssetDetail, token],
  );

  const [setCurrentQuote, setRoutePreview, setWithdrawTransaction] =
    useWithdrawStore(
      useShallow(state => [
        state.setCurrentQuote,
        state.setRoutePreview,
        state.setWithdrawTransaction,
      ]),
    );

  const [selectedAssetToken, setSelectedAssetToken] = useState<
    PortfolioAsset | undefined
  >();

  useEffect(() => {
    if (token && selectedAssetDetails) {
      setSelectedAssetToken(selectedAssetDetails);
    }
  }, [token, selectedAssetDetails]);

  const { control, handleSubmit, watch } = useForm<WithDrawForm>({
    defaultValues: {
      address: '',
      network: null,
      amount: '',
    },
    mode: 'onChange',
  });

  const addressValue = watch('address');
  const networkValue = watch('network');
  const amountValue = watch('amount');
  const isValidEthAddress = validateEthereumAddress(watch('address'));
  const isValidSolanaAddress = validateSolanaAddress(watch('address'));

  useEffect(() => {
    const token = selectedAssetDetails?.id;
    if (evmAddress && solanaAddress && token && networkValue) {
      prefetchTransferQuote({
        evmAddress,
        solanaAddress,
        token,
      });
    }
  }, [
    prefetchTransferQuote,
    evmAddress,
    solanaAddress,
    token,
    networkValue,
    selectedAssetDetails?.id,
  ]);

  const { data: transferQuote, isLoading: quoteFetching } = useTransferRoute({
    token: token || '',
    chainId: networkValue?.toString() || '',
    amount: amountValue,
    toAddress: addressValue,
    enabled: !!addressValue && !!networkValue && !!amountValue,
  });

  const quote =
    transferQuote &&
    (transferQuote.best || transferQuote.fastest || transferQuote.cheapest);

  const { data: routePreview = [], isLoading: isFlowFetching } =
    useSwapRouteFlow({
      quoteId: quote?.id,
    });

  const supportedChains = useMemo((): string[] => {
    if (!dataTokenDetails?.asset) return [];
    const availableChainIds = new Set(
      SUPPORTED_CHAINS.map(chain => chain.id.toString()),
    );
    return dataTokenDetails?.asset?.addresses
      .map(address => address.chainId)
      .filter(
        chainId => availableChainIds.has(chainId) || isSolanaChainId(chainId),
      );
  }, [dataTokenDetails?.asset]);

  useEffect(() => {
    const quoteId = quote?.id;
    if (quoteId) {
      preconfirmQuote(quoteId);
    }
  }, [preconfirmQuote, quote?.id]);

  const handleNavigate = () => {
    if (!quote) return;
    setCurrentQuote(quote);
    setRoutePreview(routePreview);
    setWithdrawTransaction({
      amount: amountValue,
      token: selectedAssetDetails?.symbol || '',
      toAddress: addressValue,
      thumb: selectedAssetDetails?.thumb || '',
    });
    navigation.navigate(SCREENS.WITHDRAW_IN_PROGRESS);
  };

  const onSubmit = () => {
    if (!quote) return;

    if (isEnabledBiometric) {
      biometricValidation({
        onSuccess: () => {
          handleNavigate();
        },
        onError: () => {
          Alert.alert('Authentication failed.');
        },
      });
    } else {
      handleNavigate();
    }
  };

  return (
    <MainLayout>
      <YStack
        width="$full"
        flex={1}
        px="$6"
        py="$6"
        justifyContent="space-between"
        flexBasis={0}>
        <YStack gap="$6" mb="$6">
          <YStack gap="$2">
            <Text>Address</Text>
            <Controller
              name="address"
              control={control}
              render={({
                field: { onChange, onBlur, value },
                fieldState: { error },
              }) => (
                <InputField
                  size="large"
                  onChangeText={value => onChange(value)}
                  onBlur={onBlur}
                  value={value}
                  errorMessage={error?.message}
                />
              )}
              rules={{
                validate: value => {
                  if (!value) return 'Address is required';
                  const isValidEthAddress = validateEthereumAddress(value);
                  const isValidSolanaAddress = validateSolanaAddress(value);
                  if (!isValidEthAddress && !isValidSolanaAddress)
                    return 'Invalid address';
                },
              }}
            />
          </YStack>
          <YStack gap="$2">
            <Text>Network</Text>
            <Controller
              name="network"
              control={control}
              render={({
                field: { onChange, onBlur, value },
                fieldState: { error },
              }) => (
                <>
                  <ChainSelect
                    canSelectAll={false}
                    borderWidth="$px"
                    borderColor={error?.message ? '$red20' : '$borderPrimary'}
                    borderRadius="$xl"
                    backgroundColor={error?.message ? '$red30' : '$green80'}
                    selectedChainId={value}
                    supportedChains={CHAINS_ALL}
                    onSelectedChain={chainId => {
                      onChange(chainId);
                      onBlur();
                    }}
                  />
                  {error?.message && (
                    <Text size="small" variant="error">
                      {error?.message}
                    </Text>
                  )}
                </>
              )}
              rules={{
                validate: value => {
                  if (value === null) return 'Network is required';
                  if (!supportedChains?.includes(value?.toString() || ''))
                    return 'Unsupported network for this asset';
                  if (!isValidEthAddress && !isValidSolanaAddress) return;
                  if (value && value.toString() === SOLANA_CHAIN_ID) {
                    if (isValidEthAddress) {
                      return 'Only Solana addresses may be used with the Solana network';
                    }
                    return;
                  }

                  if (isValidSolanaAddress)
                    return 'Only Ethereum addresses may be used with EVM compatible networks';
                },
              }}
            />
          </YStack>
          {watch('network') && (
            <XStack w="$full" p="$4" borderRadius="$3" gap="$3" bg="$white70">
              <TriangleAlert size={16} mt="$1" />
              {watch('network') && (
                <Text size="small" flex={1}>
                  {`The destination address must support ${getChainName(watch('network'))}. If not, you could lose your funds.`}
                </Text>
              )}
            </XStack>
          )}

          <WithDrawAmount
            name="amount"
            options={portfolioAssetDetail || []}
            selectedToken={selectedAssetToken?.id}
            control={control}
            usdPrice={usdPrice}
            onAssetTokenChange={setSelectedAssetToken}
          />

          {quote && (
            <YStack>
              <Text>Quote</Text>

              <SwapInfo
                quote={quote}
                destinationAssetSymbol={selectedAssetDetails?.symbol || ''}
                containerStyle={{ mt: '$4' }}
              />
            </YStack>
          )}
        </YStack>

        <Button
          onPress={handleSubmit(onSubmit)}
          isLoading={
            quoteFetching || isFlowFetching
          }>{`Withdraw ${selectedAssetDetails?.symbol}`}</Button>
      </YStack>
    </MainLayout>
  );
};
