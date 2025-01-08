import { useCallback, useState } from 'react';

// Components
import { XStack, YStack } from 'tamagui';
import {
  Button,
  InputField,
  Sheet,
  SwapPercentBox,
  SwapSettingItem,
  Text,
} from '@/components';
import { Settings2 } from '@tamagui/lucide-icons';

export const SwapSetting = () => {
  const [showSetting, setShowSetting] = useState(false);

  const handleShowSetting = () => {
    setShowSetting(true);
  };

  const handlePressSlippage = useCallback((value: number) => {
    // TODO: handle slippage
  }, []);

  return (
    <YStack justifyContent="center">
      <Button disabled>
        <Text weight="bold" color="$green85">
          Select a token
        </Text>
      </Button>
      <XStack
        gap="$1"
        borderLeftWidth="$px"
        borderLeftColor="$green85"
        right="$4"
        zIndex={1}
        pl="$4"
        position="absolute">
        <Settings2 size={20} onPress={handleShowSetting} />
      </XStack>
      <Sheet
        snapPoints={[55]}
        isOpen={showSetting}
        onOpenChange={setShowSetting}>
        <YStack py="$8" gap="$4">
          <SwapSettingItem
            title="Enable Jito bundling"
            description="Get MEV protection on Solana swaps with Jito bundles."
          />
          <SwapSettingItem
            title="Automatic slippage"
            description="Get the best slippage tolerance for your quote."
            footerContent={
              <>
                <Text>Slippage tolerance</Text>
                <XStack gap="$2">
                  <SwapPercentBox value="0.25" onPress={handlePressSlippage} />
                  <SwapPercentBox value="0.5" onPress={handlePressSlippage} />
                  <SwapPercentBox value="1.0" onPress={handlePressSlippage} />
                  <XStack flex={1}>
                    <InputField
                      size="small"
                      keyboardType="decimal-pad"
                      inputMode="decimal"
                      defaultValue="3"
                      returnKeyType="done"
                      frameProps={{ py: '$1', bg: '$green60' }}
                      rightElement={<Text size="small">%</Text>}
                    />
                  </XStack>
                </XStack>
              </>
            }
          />
        </YStack>
      </Sheet>
    </YStack>
  );
};
