import { Fragment, useCallback, useEffect, useMemo, useState } from 'react';
import { View, XStack, YStack, Image, Circle } from 'tamagui';
import { Route } from '@tamagui/lucide-icons';

import { WarningIcon } from '@/icons';
import { MainLayout } from '@/layouts';
import { Button, SwapProgress, Text } from '@/components';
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
} from '@defi-app/sdk';
import { QuoteExecutionError } from '@defi-app/sdk/services/ExecutionClient/execution-client';
import { getCurrentRouteStatus } from '@/utils/swap';
import { LoadingSpinner } from '@/components/Loading/LoadingSpinner';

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
  const [showRouting, setShowRouting] = useState(false);
  const [resolveErrorCallback, setResolveErrorCallback] = useState<
    | null
    | ((value: {
        action: ExecutionFailureAction;
        newSlippage?: number;
      }) => void)
  >(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSwap = useCallback(async () => {
    if (!currentQuote || routePreview.length === 0) return;

    try {
      const result = await performSwap({
        quote: currentQuote,
        userSlippage: user?.slippage || null,
        routeStatus: newRouteStatuses => {
          setRouteStatuses(newRouteStatuses);

          const allStepsSucceeded = newRouteStatuses.every(route =>
            route.steps.every(step => step.status === TxStatus.SUCCESS),
          );

          if (allStepsSucceeded) {
            setIsSuccess(true);
          }
        },
        handleError: async (step, remainingSlippage, error) => {
          setFailed(true);
          setMessage(error.message);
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
        setMessage(result.message);
        setFailed(true);
        return;
      }

      if (!result) {
        setFailed(true);
        return;
      }
    } catch (error) {
      setFailed(true);

      if (error && typeof error === 'object' && 'name' in error) {
        if (error.name === 'NotAllowedError') {
          setMessage('Passkey signing was declined');
          return;
        } else if (error.name === 'UserRejectedRequestError') {
          setMessage('Signing request rejected');

          return;
        }
      }
      setMessage('Something went wrong. Please try again later.');
      return;
    }
  }, [currentQuote, performSwap, routePreview, solanaTxMode, user?.slippage]);

  useEffect(() => {
    if (currentQuote) {
      handleSwap();
    }
  }, [currentQuote]);

  const tempRouting = routePreview.filter(
    route => route.routeType !== 'FEE',
  )[0];

  const chains = useMemo(
    () => uniq(tempRouting.steps.map(step => step.chainId)),
    [tempRouting],
  );
  const routeStatusText = getCurrentRouteStatus(routeStatuses);
  const isPending = !failed && !isSuccess;
  let routingSubtitle = '';
  if (failed) {
    routingSubtitle = 'Failed';
  } else if (isPending && routeStatusText) {
    routingSubtitle = `${routeStatusText}...`;
  } else {
    routingSubtitle = routeStatusText;
  }

  const isFailed = failed || routeStatusText === 'Failed';

  if (!currentQuote) {
    return null;
  }

  const nonFeeRouteStatuses = routeStatuses.filter(
    route => route.routeType !== 'FEE',
  )[0];
  const { sourceAsset, destinationAsset } = tempRouting;

  const handleShowRouting = () => {
    setShowRouting(true);
  };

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
        <Text
          size="small"
          opacity={0.8}
          color={isFailed ? '$red10' : isPending ? 'white' : '$green'}>
          {routingSubtitle}
        </Text>
      ),
      icon: (
        <XStack
          w="$8"
          h="$8"
          alignItems="center"
          justifyContent="center"
          bg="$green70"
          pos="relative"
          borderRadius="$full">
          {isPending ? (
            <LoadingSpinner />
          ) : (
            <Circle
              w="$8"
              h="$8"
              top={0}
              left={0}
              position="absolute"
              borderColor={isFailed ? '$red10' : '$green'}
              bw={2}
              overflow="hidden"
            />
          )}

          <Circle zIndex={1} w="$7" h="$7">
            <Route size={16} />
          </Circle>
        </XStack>
      ),
      actionLabel: routeStatuses.length > 1 && 'View details',
      onAction: handleShowRouting,
    },
    {
      key: 'end',
      title: `Buy ${limitDecimals(destinationAsset.amount, 6)} ${destinationAsset.symbol} ⏳`,
      subTitle: (
        <Text size="small" opacity={0.8}>
          Min. {limitDecimals(currentQuote.destinationAmountMinAfterFee, 6)}{' '}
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
        <YStack w="100%" p="$4" borderRadius="$5" bg="$white70">
          {stepList.map(
            ({ key, title, subTitle, icon, actionLabel, onAction }, index) => (
              <XStack
                key={key}
                alignItems="center"
                justifyContent="space-between"
                w="$full"
                pos="relative">
                <XStack alignItems="center" gap="$4" flex={1}>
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
                  <YStack gap="$0.5" py="$4" flex={1}>
                    <Text weight="medium" wordWrap="break-word">
                      {title}
                    </Text>
                    {subTitle}
                  </YStack>
                </XStack>

                {actionLabel && (
                  <Button
                    variant="outline"
                    fit
                    px="$3"
                    minHeight="$9"
                    textStyle={{
                      fontSize: '$3.5',
                    }}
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
        {message && (
          <XStack
            mt="$4"
            bg="$red25"
            p="$4"
            borderRadius="$4"
            bw={1}
            borderColor="$red20">
            <Text size="tiny">{message}</Text>
          </XStack>
        )}
      </YStack>
      {nonFeeRouteStatuses && (
        <SwapProgress
          isOpen={showRouting}
          quote={currentQuote}
          routeStatus={nonFeeRouteStatuses}
          onOpenChange={setShowRouting}
        />
      )}
    </MainLayout>
  );
};
