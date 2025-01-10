// Components
import { Avatar, XStack, YStack, Image } from 'tamagui';
import {
  TokenArbitrumOneIcon,
  TokenEthereumIcon,
  TokenSolanaIcon,
  DashedIcon,
} from '@/icons';
import { Text } from '../Text';
import { RoutingItem } from './RoutingItem';
import { Sheet } from '../Sheet';
import { SwapInfoItem } from './SwapInfoItem';
import { SwapDetails } from '@/interfaces';

type Props = {
  isOpen: boolean;
  swapDetail: SwapDetails;
  onOpenChange: (value: boolean) => void;
};

export const SwapProgress = ({ isOpen, swapDetail, onOpenChange }: Props) => {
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
            icon={<TokenEthereumIcon />}
            value="1.2 ETH"
            subText={
              <XStack alignItems="center" gap="$1">
                <Text size="tiny" opacity={0.8}>
                  On 1 chain
                </Text>
                <TokenArbitrumOneIcon width={10} height={10} />
              </XStack>
            }
          />
          <DashedIcon />
          <RoutingItem
            icon={<Image source={require('@/assets/images/bridge.png')} />}
            value="Bridging"
            bridgeIcon={<TokenArbitrumOneIcon width={12} height={12} />}
            subText={
              <XStack alignItems="center" gap="$1">
                <Text size="tiny" opacity={0.8}>
                  deBridge
                </Text>
              </XStack>
            }
          />
          <DashedIcon opacity={0.5} />
          <RoutingItem
            opacity={0.5}
            icon={<TokenArbitrumOneIcon />}
            value="Swap"
            bridgeIcon={<TokenSolanaIcon width={12} height={12} />}
            subText={
              <XStack alignItems="center" gap="$1">
                <Text size="tiny" opacity={0.8}>
                  Jupiter
                </Text>
              </XStack>
            }
          />
          <DashedIcon opacity={0.5} />

          <RoutingItem
            opacity={0.5}
            icon={<TokenSolanaIcon />}
            value="1.4 SOL"
            subText={
              <XStack alignItems="center" gap="$1">
                <Text size="tiny" opacity={0.8}>
                  Min 1.38 SOL
                </Text>
              </XStack>
            }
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
                  17.35 SOL&nbsp;
                  <Text size="small" opacity={0.7}>
                    ($3,065.20)
                  </Text>
                </>
              }
            />
            <SwapInfoItem title="Estimated cost" value="$8-13" bbw={1} />
          </XStack>
          <XStack w="$full">
            <SwapInfoItem title="Estimated time" value="6:23" brw={1} />
            <SwapInfoItem
              title="Providers"
              value={
                <XStack alignItems="center">
                  {Array.from({ length: 3 }).map((_, indx) => (
                    <Avatar
                      key={indx}
                      circular
                      size="$4"
                      marginLeft={indx ? -6 : undefined}>
                      <Avatar.Image
                        src={require('@/assets/images/bitcoin-token.png')}
                      />
                    </Avatar>
                  ))}
                  <Text ml="$1" size="small" weight="medium" opacity={0.8}>
                    deBridge +2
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
