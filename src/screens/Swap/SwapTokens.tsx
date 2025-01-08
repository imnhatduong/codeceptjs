import { SwapItem } from '@/components';
import { MainLayout } from '@/layouts';
import { Stack, XStack, YStack } from 'tamagui';
import { ArrowDownUp } from '@tamagui/lucide-icons';
import { SwapSetting } from '@/screens/Swap/SwapSetting';

export const SwapTokensScreen = () => {
  // TODO: handle swap tokens

  return (
    <MainLayout>
      <YStack
        flex={1}
        flexBasis={0}
        w="$full"
        px="$6"
        justifyContent="space-between">
        <YStack>
          <SwapItem />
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
            <SwapItem />
          </Stack>
        </YStack>
        <SwapSetting />
      </YStack>
    </MainLayout>
  );
};
