import { Fragment } from 'react';
import { View, XStack, YStack, Image } from 'tamagui';
import { Route } from '@tamagui/lucide-icons';

import { WarningIcon } from '@/icons';
import { MainLayout } from '@/layouts';
import { Button, Text } from '@/components';
import { getIconByChainId, limitDecimals } from '@/utils';
import { SCREENS } from '@/constants';
import { SwapStackScreenProps } from '@/interfaces';

const sourceAmount = 0.17648843242892004;
const sourceSymbol = 'ETH';
const sourceIcon = require('@/assets/images/bitcoin-token.png');
const toAmount = 0.17648843242892004;
const toSymbol = 'SOL';
const toIcon = require('@/assets/images/bitcoin-token.png');
const minimumToAmount = 0.05;
const chains = [1151111081099710, 42161];

type SwapInProgressScreenProps = SwapStackScreenProps<
  typeof SCREENS.SWAP_IN_PROGRESS
>;

export const SwapInProgressScreen = ({}: SwapInProgressScreenProps) => {
  const stepList = [
    {
      key: 'start',
      title: `Sell ${limitDecimals(sourceAmount, 6)} ${sourceSymbol.toUpperCase()}`,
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
          <Image w="$7" h="$7" src={sourceIcon} />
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
      title: `Buy ${limitDecimals(toAmount, 6)} ${toSymbol.toUpperCase()} ⏳`,
      subTitle: (
        <Text size="small" opacity={0.8}>
          Min. ${limitDecimals(minimumToAmount, 6)} ${toSymbol.toUpperCase()}
        </Text>
      ),
      icon: (
        <XStack
          p="$0.5"
          alignItems="center"
          justifyContent="center"
          bg="$green70"
          borderRadius="$full">
          <Image w="$7" h="$7" src={toIcon} />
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
