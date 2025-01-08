import { Button, SwapItem } from '@/components';
import { SCREENS } from '@/constants';
import { SwapStackScreenProps } from '@/interfaces';
import { MainLayout } from '@/layouts';
import { SwapRouting } from './SwapRouting';
import { SwapSetting } from './SwapSetting';
import { ArrowDownUp, Settings2 } from '@tamagui/lucide-icons';
import { Stack, XStack, YStack } from 'tamagui';

type SwapTokensScreenProps = SwapStackScreenProps<typeof SCREENS.SWAP_TOKEN>;

export const SwapTokensScreen = ({ navigation }: SwapTokensScreenProps) => {
  // TODO: handle swap tokens

  const handleSelectToken = () => {};

  const handleSwap = () => {
    navigation.navigate(SCREENS.SWAP_IN_PROGRESS);
  };

  return (
    <MainLayout>
      <YStack
        flex={1}
        flexBasis={0}
        w="$full"
        px="$6"
        justifyContent="space-between">
        <YStack>
          <SwapItem hasSwapUSD onSelectToken={handleSelectToken} />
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
              <ArrowDownUp size={20} />
            </XStack>
          </YStack>
          <Stack mt="$4">
            <SwapItem onSelectToken={handleSelectToken} />
          </Stack>
        </YStack>
        <YStack gap="$4">
          <SwapRouting />
          <YStack alignContent="center" justifyContent="center">
            <Button onPress={handleSwap} textStyle={{ color: '$black10' }}>
              Swap SOL for ETH
            </Button>
            <XStack
              gap="$1"
              borderLeftWidth="$px"
              borderLeftColor="$green85"
              right="$4"
              zIndex={1}
              pl="$4"
              position="absolute">
              <Settings2 size={20} color="$black10" />
            </XStack>
          </YStack>
          <SwapSetting />
        </YStack>
      </YStack>
    </MainLayout>
  );
};
