import { useCallback, useEffect, useState } from 'react';
import { TouchableOpacity } from 'react-native';

// Interfaces
import { AssetDetail, SwapStackScreenProps } from '@/interfaces';
import { CompletedRoute, RouteResponseSelection } from '@defi-app/sdk';

// Logic
import {
  useCreateSwap,
  useGetTokenById,
  useGetWallets,
  useGetRouteDetail,
  useGetUserDefiProfile,
} from '@/apis';
import { formatAccountWallets } from '@/utils';

// Constants
import { MAX_COUNTDOWN_TIME, SCREENS } from '@/constants';

// Components
import { Stack, XStack, YStack } from 'tamagui';
import { ArrowDownUp, Settings2 } from '@tamagui/lucide-icons';
import { Button, SwapItem, Text } from '@/components';
import { MainLayout } from '@/layouts';
import { SwapRouting } from './SwapRouting';
import { SwapSetting } from './SwapSetting';

type SwapTokensScreenProps = SwapStackScreenProps<typeof SCREENS.SWAP_TOKEN>;

export const SwapTokensScreen = ({ navigation }: SwapTokensScreenProps) => {
  const [inputValue, setInputValue] = useState(0);
  const [inputTokenId, setInputTokenId] = useState('');
  const [outputTokenId, setOutputTokenId] = useState('');
  const [inputToken, setInputToken] = useState<AssetDetail | undefined>();
  const [outputToken, setOutputToken] = useState<AssetDetail | undefined>();
  const { data: user } = useGetUserDefiProfile();
  const [routeStatuses, setRouteStatuses] = useState<
    CompletedRoute[] | undefined
  >();
  const [showSetting, setShowSetting] = useState(false);

  const handleGetTokenSuccess = (data: AssetDetail) => {
    if (data.id === inputTokenId) {
      setInputToken(data);
    } else if (data.id === outputTokenId) {
      setOutputToken(data);
    }
  };

  const handleGetRouteDetailSuccess = (data: CompletedRoute[]) => {
    setRouteStatuses(data);
  };

  const { mutate: getRoute, isPending: isPendingGetRoute } = useGetRouteDetail(
    handleGetRouteDetailSuccess,
  );
  const handlePrefetchSwapSuccess = ({
    best,
    fastest,
    cheapest,
  }: RouteResponseSelection) => {
    const id = best?.id || fastest?.id || cheapest?.id;
    if (id) {
      getRoute(id);
    }
  };

  const { mutate: getToken } = useGetTokenById(handleGetTokenSuccess);
  const {
    data: swapDetail,
    mutate: createPreSwap,
    isPending: isPendingCreateSwap,
  } = useCreateSwap(handlePrefetchSwapSuccess);
  const { data: wallets } = useGetWallets();

  const accounts = formatAccountWallets(wallets || []);

  // Get asset details to display current value exactly
  const handleSelectInputToken = useCallback(
    (tokenId: string) => {
      setInputTokenId(tokenId);
      getToken(tokenId);
    },
    [getToken],
  );

  const handleSelectOutputToken = useCallback(
    (tokenId: string) => {
      setOutputTokenId(tokenId);
      getToken(tokenId);
    },
    [getToken],
  );

  const createSwap = useCallback(() => {
    if (
      inputTokenId &&
      outputTokenId &&
      accounts.evmAddress &&
      accounts.solanaAddress &&
      inputValue
    ) {
      createPreSwap({
        evmAddress: accounts.evmAddress,
        solanaAddress: accounts.solanaAddress,
        fromToken: inputTokenId,
        toToken: outputTokenId,
        amount: inputValue.toString(),
        slippage: user?.slippage || undefined,
      });
    }
  }, [
    accounts.evmAddress,
    accounts.solanaAddress,
    inputValue,
    user?.slippage,
    createPreSwap,
    inputTokenId,
    outputTokenId,
  ]);

  // Prefetch swap information every 60 seconds to get the latest value
  useEffect(() => {
    createSwap();
    const intervalId = setInterval(createSwap, MAX_COUNTDOWN_TIME * 1000);
    return () => clearInterval(intervalId);
  }, [createSwap]);

  const handleSwap = () => {
    navigation.navigate(SCREENS.SWAP_IN_PROGRESS);
  };

  const handleShowSetting = () => {
    setShowSetting(true);
  };

  const currentSwap =
    inputValue > 0
      ? swapDetail?.best || swapDetail?.fastest || swapDetail?.cheapest
      : null;

  const handleSwitchAssets = useCallback(() => {
    setInputToken(outputToken);
    setOutputToken(inputToken);

    setInputTokenId(outputTokenId);
    setOutputTokenId(inputTokenId);
    setInputValue(0);
  }, [inputToken, inputTokenId, outputToken, outputTokenId]);

  return (
    <MainLayout>
      <YStack
        flex={1}
        flexBasis={0}
        w="$full"
        px="$6"
        justifyContent="space-between">
        <YStack>
          <SwapItem
            inputAmount={inputValue}
            hasSwapUSD
            selectedToken={inputToken}
            swapDetail={currentSwap}
            onSelectToken={handleSelectInputToken}
            onValueChange={setInputValue}
          />
          <YStack justifyContent="center" alignItems="center">
            <XStack
              w="$10"
              h="$10"
              justifyContent="center"
              alignItems="center"
              t={-12}
              borderRadius="$circle"
              bg="$primary"
              zIndex="$1"
              position="absolute">
              <TouchableOpacity onPress={handleSwitchAssets}>
                <ArrowDownUp size={20} />
              </TouchableOpacity>
            </XStack>
          </YStack>
          <Stack mt="$4">
            <SwapItem
              inputAmount={inputValue}
              selectedToken={outputToken}
              readOnly
              isPending={isPendingCreateSwap || isPendingGetRoute}
              swapDetail={currentSwap}
              onSelectToken={handleSelectOutputToken}
            />
          </Stack>
        </YStack>
        <YStack gap="$4">
          {routeStatuses && currentSwap ? (
            <>
              <SwapRouting
                routeStatuses={routeStatuses}
                swapDetail={currentSwap}
              />
              <YStack alignContent="center" justifyContent="center">
                <Button onPress={handleSwap} textStyle={{ color: '$black10' }}>
                  Swap
                </Button>
                <XStack
                  gap="$1"
                  borderLeftWidth="$px"
                  borderLeftColor="$green85"
                  right="$4"
                  zIndex={1}
                  pl="$4"
                  position="absolute">
                  <TouchableOpacity onPress={handleShowSetting}>
                    <Settings2 size={20} color="$black10" />
                  </TouchableOpacity>
                </XStack>
              </YStack>
            </>
          ) : (
            <XStack>
              <Button
                disabled
                isLoading={isPendingCreateSwap || isPendingGetRoute}>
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
        <SwapSetting isOpen={showSetting} onOpenChange={setShowSetting} />
      </YStack>
    </MainLayout>
  );
};
