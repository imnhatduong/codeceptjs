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
  SegmentedControl,
} from '@/components';
import { Settings2 } from '@tamagui/lucide-icons';

type Props = { isPending?: boolean };

export const SwapSetting = ({ isPending = false }: Props) => {
  const [showSetting, setShowSetting] = useState(false);

  const handleShowSetting = () => {
    setShowSetting(true);
  };

  const handlePressSlippage = useCallback((value: number) => {
    // TODO: handle slippage
  }, []);

  return (
    <YStack justifyContent="center">
      <Button disabled isLoading={isPending}>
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
        snapPoints={[60]}
        hasHandle
        isOpen={showSetting}
        onOpenChange={setShowSetting}>
        <YStack py="$8" gap="$4">
          <YStack bw="$px" borderColor="$green35" p="$4" br="$4" gap="$4">
            <YStack flex={1} pr="$4">
              <Text weight="medium">Solana Transaction Mode</Text>
              <Text size="small" opacity={0.8} mt="$2">
                Choose your preferred transaction mode for Solana swaps.
              </Text>
            </YStack>

            <SegmentedControl options={['Auto', 'Jito', 'Classic']} />
          </YStack>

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
