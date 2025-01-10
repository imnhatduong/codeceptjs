// Components
import { XStack, YStack, Image } from 'tamagui';
import { DashedIcon } from '@/icons';
import { Text } from '../Text';
import { RoutingItem } from './RoutingItem';
import { Sheet } from '../Sheet';
import { SwapInfoItem } from './SwapInfoItem';
import { getIconByChainId, uniq } from '@/utils';
import { memo, useMemo } from 'react';
import { getReadOnlyValue, getRouteFees, getStepStatus } from '@/utils/swap';
import { CompletedRoute, ApiQuote } from '@defi-app/sdk';

type Props = {
  isOpen: boolean;
  swapDetail: ApiQuote;
  routeStatuses: CompletedRoute[];
  onOpenChange: (value: boolean) => void;
};

const SwapProgressBase = ({
  isOpen,
  swapDetail,
  routeStatuses,
  onOpenChange,
}: Props) => {
  const nonFeeRouteStatus = routeStatuses.filter(
    route => route.routeType !== 'FEE',
  )[0];
  const { steps, sourceAsset, destinationAsset } = nonFeeRouteStatus;
  const stepStatuses = steps.map(step =>
    getStepStatus(sourceAsset.amount, step),
  );
  const { textRange } = getRouteFees(swapDetail);
  const {
    providers,
    sourceAmount,
    destinationAmountAfterFeeUsd,
    destinationAmountMinAfterFee,
    totalExecutionDuration,
  } = swapDetail;

  const chains = useMemo(() => uniq(steps.map(step => step.chainId)), [steps]);

  const providerNames =
    providers.length === 1
      ? providers[0].name
      : `${providers[0].name}, +${providers.length - 1} more`;

  return (
    <Sheet
      snapPoints={[92]}
      isOpen={isOpen}
      hasHandle
      sheetStyle={{
        p: 0,
      }}
      onOpenChange={onOpenChange}>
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
            value={`${sourceAmount} ${sourceAsset.symbol}`}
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
                    <Text textTransform="capitalize" size="tiny" opacity={0.8}>
                      {step.line2}
                    </Text>
                  </XStack>
                }
              />
              <DashedIcon opacity={0.5} />
            </YStack>
          ))}

          <RoutingItem
            opacity={0.5}
            icon={
              <Image
                source={{ uri: destinationAsset.image }}
                w="$6"
                h="$6"
                borderRadius="$full"
              />
            }
            value={`${getReadOnlyValue(swapDetail)} ${destinationAsset.symbol}`}
          />
        </YStack>

        {/* Swap info */}
        <YStack
          mt="$20"
          br="$4"
          overflow="hidden"
          bw={1}
          borderColor="$white60">
          <XStack w="$full" borderColor="$white60">
            <SwapInfoItem
              title="Min. received"
              brw={1}
              bbw={1}
              value={
                <>
                  {Number(destinationAmountMinAfterFee).toFixed(6)}
                  &nbsp;
                  {destinationAsset.symbol}
                  <Text size="small" opacity={0.7}>
                    {`($${destinationAmountAfterFeeUsd.toFixed(2)})`}
                  </Text>
                </>
              }
            />
            <SwapInfoItem
              title="Estimated cost"
              value={`${textRange}`}
              bbw={1}
            />
          </XStack>
          <XStack w="$full">
            <SwapInfoItem
              title="Estimated time"
              value={`${totalExecutionDuration}s`}
              brw={1}
            />
            <SwapInfoItem
              title="Providers"
              value={
                <XStack alignItems="center">
                  <Text
                    textTransform="capitalize"
                    size="small"
                    weight="medium"
                    opacity={0.8}>
                    {providerNames}
                  </Text>
                </XStack>
              }
            />
          </XStack>
        </YStack>
      </YStack>
    </Sheet>
  );
};

export const SwapProgress = memo(SwapProgressBase);
