import { memo, useMemo } from 'react';
import { ApiQuote, CompletedRoute } from '@defi-app/sdk';
import { Image, Spinner, XStack, YStack } from 'tamagui';

// Utils
import { getIconByChainId, uniq, formatQuantity } from '@/utils';
import { getReadOnlyValue, getStepStatus } from '@/utils/swap';

// Components
import { DashedIcon } from '@/icons';
import { Sheet } from '../Sheet';
import { Text } from '../Text';
import { RoutingItem } from './RoutingItem';
import { SwapInfo } from './SwapInfo';

type Props = {
  isOpen: boolean;
  isLoading?: boolean;
  swapDetail?: ApiQuote;
  routeStatuses: CompletedRoute[];
  onOpenChange: (value: boolean) => void;
};

const SwapProgressBase = ({
  isOpen,
  isLoading,
  swapDetail,
  routeStatuses,
  onOpenChange,
}: Props) => {
  const nonFeeRouteStatus = routeStatuses.filter(
    route => route.routeType !== 'FEE',
  )[0] || { steps: [], sourceAsset: {}, destinationAsset: {}, status: '' };
  const { steps, sourceAsset, destinationAsset, status } = nonFeeRouteStatus;
  const isCompleted = (status as string) === 'COMPLETED';
  const stepStatuses = steps.map(step =>
    getStepStatus(sourceAsset.amount, step),
  );

  const chains = useMemo(() => uniq(steps.map(step => step.chainId)), [steps]);

  return (
    <Sheet
      snapPoints={[92]}
      isOpen={isOpen}
      hasHandle
      sheetStyle={{
        p: 0,
      }}
      onOpenChange={onOpenChange}>
      {isLoading ? (
        <Spinner mt="$10" />
      ) : (
        <YStack alignItems="center" flex={1} px="$4">
          <Image
            source={require('@/assets/images/dot-grid.png')}
            position="absolute"
            w="$full"
            zIndex={-1}
          />

          {/* Swap progress */}
          <YStack alignItems="center" pt="$15">
            <RoutingItem
              icon={
                <Image
                  source={{ uri: sourceAsset.image }}
                  w="$6"
                  h="$6"
                  borderRadius="$full"
                />
              }
              value={`${formatQuantity(sourceAsset.amount)} ${sourceAsset.symbol}`}
              subText={
                <XStack alignItems="center" gap="$1">
                  <Text size="tiny" opacity={0.8}>
                    On 1 chain &nbsp;&nbsp;
                  </Text>
                  <XStack>{getIconByChainId(Number(chains[0]), '$3')}</XStack>
                </XStack>
              }
            />
            <DashedIcon />
            {stepStatuses.map((step, index) => (
              <YStack key={index} alignItems="center">
                <RoutingItem
                  icon={<></>}
                  value={step.line1}
                  bridgeIcon={getIconByChainId(Number(chains[index]), '$3')}
                  subText={
                    <XStack alignItems="center" gap="$1">
                      <Text
                        textTransform="capitalize"
                        size="tiny"
                        opacity={0.8}>
                        {step.line2}
                      </Text>
                    </XStack>
                  }
                />
                <DashedIcon opacity={isCompleted ? 1 : 0.5} />
              </YStack>
            ))}

            <RoutingItem
              opacity={isCompleted ? 1 : 0.5}
              icon={
                <Image
                  source={{ uri: destinationAsset.image }}
                  w="$6"
                  h="$6"
                  borderRadius="$full"
                />
              }
              value={`${swapDetail ? getReadOnlyValue(swapDetail) : formatQuantity(destinationAsset.amount)} ${destinationAsset.symbol}`}
            />
          </YStack>

          {/* Swap info */}
          {!!swapDetail && (
            <SwapInfo
              swapDetail={swapDetail}
              destinationAssetSymbol={destinationAsset.symbol}
            />
          )}
        </YStack>
      )}
    </Sheet>
  );
};

export const SwapProgress = memo(SwapProgressBase);
