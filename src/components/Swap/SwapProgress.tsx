import { memo, useMemo } from 'react';
import { ExtendedCompletedRoute, Quote } from '@defi-app/sdk';
import { Image, Spinner, styled, XStack, YStack } from 'tamagui';
import { Image as EImage } from 'expo-image';

// Utils
import { getIconByChainId, uniq, formatQuantity } from '@/utils';
import { createHierarchy, getReadOnlyValue, getStepStatus } from '@/utils/swap';

// Components
import { Sheet } from '../Sheet';
import { Text } from '../Text';
import { RoutingItem } from './RoutingItem';
import { SwapInfo } from './SwapInfo';
import { StepNode, TerminalNode } from '@/interfaces';

type Props = {
  isOpen: boolean;
  quote?: Quote;
  isLoading?: boolean;
  routes: ExtendedCompletedRoute[];
  onOpenChange: (value: boolean) => void;
};

const ProviderImage = styled(EImage, {
  name: 'ProviderImage',
  width: 24,
  height: 24,
  objectFit: 'cover',
  borderRadius: 12,
});

const DashedIcon = styled(YStack, {
  name: 'DashedIcon',
  width: 1,
  borderStyle: 'dashed',
  borderLeftWidth: 2,
  borderColor: 'white',
  minHeight: 60,
});

const SwapProgressBase = ({
  isOpen,
  quote,
  isLoading = false,
  routes,
  onOpenChange,
}: Props) => {
  const nonFeeRouteStatuses = routes.filter(route => route.routeType !== 'FEE');
  const { root, getChildren, terminal } = createHierarchy(nonFeeRouteStatuses);

  const steps = getChildren(root).filter(
    node => node.nodeType === 'step',
  ) as StepNode[];

  const chains = useMemo(
    () =>
      uniq(
        nonFeeRouteStatuses.map(routeStatus => routeStatus.steps[0].chainId),
      ),
    [nonFeeRouteStatuses],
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
            <YStack alignItems="center" pt="$15" justifyContent="center">
              <RoutingItem
                icon={
                  <Image
                    source={{ uri: root.token?.image }}
                    w="$6"
                    h="$6"
                    borderRadius="$full"
                  />
                }
                value={`${formatQuantity(root.amount)} ${root.tokenSymbol}`}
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
              <XStack flex={1} gap="$4" justifyContent="center">
                {steps.map((step, index) => {
                  const status = getStepStatus(step);

                  const childSteps = getChildren(step).filter(
                    it => it.nodeType === 'step',
                  ) as StepNode[];

                  return (
                    <YStack flex={1} key={index} alignItems="center">
                      <RoutingItem
                        f={1}
                        w={steps.length === 1 ? 264 : '100%'}
                        icon={
                          status.icon ? (
                            <ProviderImage source={status.icon} />
                          ) : (
                            getIconByChainId(Number(step.chainId))
                          )
                        }
                        value={status.line1}
                        bridgeIcon={getIconByChainId(
                          Number(step.chainId),
                          '$3',
                        )}
                        subText={
                          status.line2 && (
                            <XStack alignItems="center" gap="$1" flex={1}>
                              <Text
                                textTransform="capitalize"
                                size="tiny"
                                opacity={0.8}>
                                {status.line2}
                              </Text>
                            </XStack>
                          )
                        }
                      />

                      <DashedIcon
                        height={childSteps.length > 0 ? 60 : '100%'}
                      />

                      {childSteps.length > 0 &&
                        childSteps.map((child, index) => {
                          const childStatus = getStepStatus(child);
                          return (
                            <YStack key={index} alignItems="center">
                              <RoutingItem
                                f={1}
                                w={childSteps.length === 1 ? 264 : '100%'}
                                icon={
                                  <ProviderImage source={childStatus.icon} />
                                }
                                value={childStatus.line1}
                                bridgeIcon={getIconByChainId(
                                  Number(child.chainId),
                                  '$3',
                                )}
                                subText={
                                  <XStack alignItems="center" gap="$1">
                                    <Text
                                      textTransform="capitalize"
                                      size="tiny"
                                      opacity={0.8}>
                                      {childStatus.line2}
                                    </Text>
                                  </XStack>
                                }
                              />
                              <DashedIcon />
                            </YStack>
                          );
                        })}
                    </YStack>
                  );
                })}
              </XStack>
              <RoutingItem
                icon={
                  <Image
                    source={{ uri: terminal.token?.image }}
                    w="$6"
                    h="$6"
                    borderRadius="$full"
                  />
                }
                value={`${quote ? getReadOnlyValue(quote) : formatQuantity(terminal.amount)} ${terminal.tokenSymbol}`}
              />
            </YStack>

            {!!quote && (
              <SwapInfo
                quote={quote}
                destinationAsset={terminal.token?.image || ''}
              />
            )}
          </YStack>
        </YStack>
      )}
    </Sheet>
  );
};

export const SwapProgress = memo(SwapProgressBase);
