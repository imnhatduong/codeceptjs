import { Fragment, useCallback, useEffect, useState } from 'react';
import { View, XStack, YStack, Image } from 'tamagui';
import { Route } from '@tamagui/lucide-icons';

import { WarningIcon } from '@/icons';
import { MainLayout } from '@/layouts';
import { Button, Text } from '@/components';
import { getIconByChainId, limitDecimals, uniq } from '@/utils';
import { SCREENS } from '@/constants';
import { SwapStackScreenProps } from '@/interfaces';
import { useSwapStore } from '@/stores';
import { useShallow } from 'zustand/react/shallow';
import { useGetUserDefiProfile, useSwapMutation } from '@/apis';
import {
  ExtendedCompletedRoute,
  TxStatus,
  ExecutionFailureAction,
  Step,
} from '@defi-app/sdk';
import { QuoteExecutionError } from '@defi-app/sdk/services/ExecutionClient/execution-client';

type SwapInProgressScreenProps = SwapStackScreenProps<
  typeof SCREENS.SWAP_IN_PROGRESS
>;

export const SwapInProgressScreen = ({}: SwapInProgressScreenProps) => {
  const [currentQuote, routePreview, solanaTxMode] = useSwapStore(
    useShallow(state => [
      state.currentQuote,
      state.routePreview,
      state.solanaTxMode,
    ]),
  );
  const [routeStatuses, setRouteStatuses] = useState<ExtendedCompletedRoute[]>(
    [],
  );
  const { data: user } = useGetUserDefiProfile();
  const { mutateAsync: performSwap } = useSwapMutation();
  const [failed, setFailed] = useState(false);
  const [message, setMessage] = useState('');
  const [resolveErrorCallback, setResolveErrorCallback] = useState<
    | null
    | ((value: {
        action: ExecutionFailureAction;
        newSlippage?: number;
      }) => void)
  >(null);
  const [errorHandlingInfo, setErrorHandlingInfo] = useState<{
    step?: Step;
    remainingSlippage?: number | null;
    error?: Error;
    origin?: string;
  } | null>(null);

  const handleSwap = useCallback(async () => {
    if (!currentQuote || routePreview.length === 0) return;

    let successNotified = false;

    try {
      const result = await performSwap({
        quote: currentQuote,
        userSlippage: user?.slippage || null,
        routeStatus: newRouteStatuses => {
          setRouteStatuses(newRouteStatuses);

          const allStepsSucceeded = newRouteStatuses.every(route =>
            route.steps.every(step => step.status === TxStatus.SUCCESS),
          );

          if (allStepsSucceeded && !successNotified) {
            successNotified = true;
            setMessage('Swap completed successfully!');
          }
        },
        handleError: async (step, remainingSlippage, error) => {
          setErrorHandlingInfo({
            step,
            remainingSlippage,
            error,
            origin: 'handleErrorCallback',
          });
          setFailed(true);

          return new Promise<{
            action:
              | ExecutionFailureAction.RETRY_NEW_SLIPPAGE
              | ExecutionFailureAction.THROW;
            newSlippage?: number;
          }>(resolve => {
            setResolveErrorCallback(
              () =>
                (result: {
                  action: ExecutionFailureAction;
                  newSlippage?: number;
                }) => {
                  if (
                    result.action ===
                      ExecutionFailureAction.RETRY_NEW_SLIPPAGE &&
                    result.newSlippage !== undefined
                  ) {
                    setFailed(false);
                    resolve({
                      action:
                        ExecutionFailureAction.RETRY_NEW_SLIPPAGE as ExecutionFailureAction.RETRY_NEW_SLIPPAGE,
                      newSlippage: result.newSlippage,
                    });
                  } else if (result.action === ExecutionFailureAction.THROW) {
                    resolve({
                      action:
                        ExecutionFailureAction.THROW as ExecutionFailureAction.THROW,
                    });
                  }
                },
            );
          });
        },
        solanaTxMode,
      });

      if (result instanceof QuoteExecutionError) {
        console.error('Quote Execution Error:', result.message);
        setErrorHandlingInfo({ error: result });
        setFailed(true);
        return;
      }

      if (!result) {
        setFailed(true);
        return;
      }
    } catch (error) {
      console.error(error);

      if (error && typeof error === 'object' && 'name' in error) {
        if (error.name === 'NotAllowedError') {
          setMessage('Passkey signing was declined');
          return;
        } else if (error.name === 'UserRejectedRequestError') {
          setMessage('Signing request rejected');

          return;
        }
      }
      setFailed(true);
    } finally {
      setFailed(false);
    }
  }, [currentQuote, performSwap, routePreview, solanaTxMode, user?.slippage]);

  useEffect(() => {
    if (currentQuote) {
      handleSwap();
    }
  }, [currentQuote, handleSwap]);

  if (!currentQuote) {
    return null;
  }
  const routeInfo = routePreview[0];
  const chains = uniq(routeInfo.steps.map(step => step.chainId));
  const { sourceAsset, destinationAsset } = routeInfo;

  const stepList = [
    {
      key: 'start',
      title: `Sell ${limitDecimals(currentQuote.sourceAmount, 6)} ${sourceAsset.symbol}`,
      subTitle: (
        <XStack alignItems="center">
          <Text size="small" opacity={0.8}>
            On {chains.length} chain{chains.length > 1 ? 's' : ''}&nbsp;&nbsp;
          </Text>
          {chains.map(id => (
            <Fragment key={id}>{getIconByChainId(Number(id), '$4')}</Fragment>
          ))}
        </XStack>
      ),
      icon: (
        <XStack
          p="$0.5"
          alignItems="center"
          justifyContent="center"
          bg="$green70"
          borderRadius="$full">
          <Image w="$7" h="$7" src={sourceAsset.image} />
        </XStack>
      ),
    },
    {
      key: 'routing',
      title: 'Routing ✨',
      subTitle: (
        <Text size="small" opacity={0.8}>
          Swapping...
        </Text>
      ),
      icon: (
        <XStack
          w="$9"
          h="$9"
          alignItems="center"
          justifyContent="center"
          bg="$green70"
          pos="relative"
          borderRadius="$full">
          <Route size={16} />
        </XStack>
      ),
      actionLabel: 'View details',
      onAction: () => ({}),
    },
    {
      key: 'end',
      title: `Buy ${limitDecimals(destinationAsset.amount, 6)} ${destinationAsset.symbol} ⏳`,
      subTitle: (
        <Text size="small" opacity={0.8}>
          Min. ${limitDecimals(currentQuote.destinationAmountMinAfterFee, 6)} $
          {destinationAsset.symbol}
        </Text>
      ),
      icon: (
        <XStack
          p="$0.5"
          alignItems="center"
          justifyContent="center"
          bg="$green70"
          borderRadius="$full">
          <Image w="$7" h="$7" src={destinationAsset.image} />
        </XStack>
      ),
    },
  ];

  return (
    <MainLayout>
      <YStack flex={1} gap="$4" px="$6" py="$4">
        <YStack p="$4" borderRadius="$5" bg="$white70">
          {stepList.map(
            ({ key, title, subTitle, icon, actionLabel, onAction }, index) => (
              <XStack
                key={key}
                alignItems="center"
                justifyContent="space-between"
                pos="relative">
                <XStack alignItems="center" gap="$4">
                  {index < stepList.length - 1 && (
                    <View
                      pos="absolute"
                      top="50%"
                      left={16}
                      height="$full"
                      borderLeftWidth="$0.5"
                      borderStyle={index === 1 ? 'dashed' : 'solid'}
                      borderLeftColor="$borderPrimary"
                    />
                  )}

                  {icon}
                  <YStack gap="$0.5" py="$4">
                    <Text weight="medium">{title}</Text>
                    {subTitle}
                  </YStack>
                </XStack>

                {actionLabel && (
                  <Button
                    variant="outline"
                    fit
                    px="$4"
                    borderRadius="$8"
                    bg="transparent"
                    onPress={onAction}>
                    {actionLabel}
                  </Button>
                )}
              </XStack>
            ),
          )}
        </YStack>

        <XStack w="$full" p="$4" borderRadius="$5" gap="$3" bg="$white70">
          <View mt="$0.5">
            <WarningIcon />
          </View>
          <Text size="small" opacity={0.8} flex={1}>
            Don&#39;t close the app until trade is complete. Closing the app
            will cancel your trade.
          </Text>
        </XStack>
      </YStack>
    </MainLayout>
  );
};
