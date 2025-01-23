import { memo, useMemo } from 'react';
import { ExtendedCompletedRoute, Quote } from '@defi-app/sdk';
import { Image, Spinner, styled, XStack, YStack } from 'tamagui';
import { Image as EImage } from 'expo-image';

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
  quote?: Quote;
  isLoading?: boolean;
  routeStatus?: ExtendedCompletedRoute;
  onOpenChange: (value: boolean) => void;
};

const ProviderImage = styled(EImage, {
  name: 'ProviderImage',

  width: 24,
  height: 24,
  objectFit: 'cover',
  borderRadius: 12,
});

const SwapProgressBase = ({
  isOpen,
  quote,
  isLoading = false,
  routeStatus,
  onOpenChange,
}: Props) => {
  const chains = useMemo(
    () =>
      routeStatus ? uniq(routeStatus.steps.map(step => step.chainId)) : [],
    [routeStatus],
  );
  if (!routeStatus) {
    return null;
  }
  const { steps, sourceAsset, destinationAsset, status } = routeStatus;
  const isCompleted = (status as string) === 'COMPLETED';
  const stepStatuses = steps.map(step =>
    getStepStatus(sourceAsset.amount, step),
  );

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
        <YStack mt="$20" alignItems="center" justifyContent="center">
          <Spinner mt="$10" />
        </YStack>
      ) : (
        <YStack alignItems="center" flex={1} mt="$4" mb="$10">
          <Image
            source={require('@/assets/images/dot-grid.png')}
            position="absolute"
            w="$full"
            zIndex={-1}
          />

          {/* Swap progress */}
          <YStack w="$full" px="$4">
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
                    icon={
                      <ProviderImage source={step.icon ?? sourceAsset.image} />
                    }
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
                value={`${quote ? getReadOnlyValue(quote) : formatQuantity(destinationAsset.amount)} ${destinationAsset.symbol}`}
              />
            </YStack>

            {/* Swap info */}

            {!!quote && (
              <SwapInfo
                quote={quote}
                destinationAssetSymbol={destinationAsset.symbol}
              />
            )}
          </YStack>
        </YStack>
      )}
    </Sheet>
  );
};

export const SwapProgress = memo(SwapProgressBase);
