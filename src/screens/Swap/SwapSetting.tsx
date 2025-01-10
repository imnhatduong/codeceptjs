import { useEffect, useState } from 'react';
import { SolanaTxMode } from '@defi-app/sdk';
import { useShallow } from 'zustand/react/shallow';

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
import { useGetUserDefiProfile, useUpdateUserSlippage } from '@/apis';
import { MAX_SLIPPAGE, MIN_SLIPPAGE, SWAP_MODES } from '@/constants';
import { useSwapStore } from '@/stores';

type Props = { isPending?: boolean };

export const SwapSetting = ({ isPending = false }: Props) => {
  const [showSetting, setShowSetting] = useState(false);

  const [setSolanaTxMode, solanaTxMode] = useSwapStore(
    useShallow(state => [state.setSolanaTxMode, state.solanaTxMode]),
  );

  const { data: userDefi } = useGetUserDefiProfile();
  const { mutate: updateUserSlippage, isPending: isLoadingUpdateSlippage } =
    useUpdateUserSlippage();

  const [inputValue, setInputValue] = useState<string>(
    userDefi?.slippage ? (userDefi?.slippage * 100).toString() : '',
  );
  const [slippageError, setSlippageError] = useState<string | null>(null);

  const isAutoSlippage = userDefi?.slippage === null;

  useEffect(() => {
    if (userDefi?.slippage === null) {
      setInputValue('');
    } else {
      setInputValue(
        (userDefi?.slippage ? userDefi?.slippage * 100 : '').toString(),
      );
    }
  }, [userDefi?.slippage]);

  const handleShowSetting = () => {
    setShowSetting(true);
  };

  const handleUpdateSlippage = (value: number | null) => {
    setSlippageError(null);

    if (value !== userDefi?.slippage) {
      updateUserSlippage(value);
    }
  };

  const handleBlurInput = () => {
    const parsedValue = Number.parseFloat(inputValue) / 100;

    if (Number.isNaN(parsedValue)) return;

    if (parsedValue < MIN_SLIPPAGE) {
      return setSlippageError(
        `Slippage is too low. Minimum allowed is ${MIN_SLIPPAGE * 100}%`,
      );
    }

    if (parsedValue > MAX_SLIPPAGE) {
      return setSlippageError(
        `Slippage is too high. Maximum allowed is ${MAX_SLIPPAGE * 100}%`,
      );
    }

    handleUpdateSlippage(parsedValue);
  };

  const handleToggleAutoSlippage = () => {
    const value = isAutoSlippage ? MIN_SLIPPAGE * 5 : null;

    handleUpdateSlippage(value);
  };

  const handleChangeSolanaTxMode = (value: string) => {
    setSolanaTxMode(value as SolanaTxMode);
  };

  return (
    <YStack justifyContent="center">
      <Button disabled isLoading={isPending}>
        <Text weight="bold" color="$green85">
          Select a token
        </Text>
      </Button>
      <XStack
        top={0}
        bottom={0}
        right={0}
        alignItems="center"
        justifyContent="center"
        gap="$1"
        zIndex={1}
        position="absolute"
        onPress={handleShowSetting}>
        <XStack px="$4" borderLeftWidth="$px" borderLeftColor="$green85">
          <Settings2 size={20} />
        </XStack>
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

            <SegmentedControl
              defaultValue={solanaTxMode}
              options={SWAP_MODES}
              onChange={handleChangeSolanaTxMode}
            />
          </YStack>

          <SwapSettingItem
            title="Automatic slippage"
            description="Get the best slippage tolerance for your quote."
            defaultChecked={isAutoSlippage}
            footerContent={
              isAutoSlippage ? (
                <XStack
                  w="$full"
                  alignItems="center"
                  justifyContent="space-between">
                  <Text>Slippage tolerance</Text>
                  <Text size="small" opacity={0.8}>
                    1%
                  </Text>
                </XStack>
              ) : (
                <>
                  <Text>Slippage tolerance</Text>
                  <XStack gap="$2">
                    {[0.0025, 0.005, 0.01].map(value => {
                      const isSelected = userDefi?.slippage === value;

                      return (
                        <SwapPercentBox
                          key={value}
                          value={value}
                          isSelected={isSelected}
                          disabled={isLoadingUpdateSlippage}
                          onPress={handleUpdateSlippage}
                        />
                      );
                    })}
                    <XStack flex={1}>
                      <InputField
                        value={inputValue}
                        disabled={isLoadingUpdateSlippage}
                        size="small"
                        keyboardType="decimal-pad"
                        inputMode="decimal"
                        defaultValue="3"
                        returnKeyType="done"
                        frameProps={{ py: '$1', bg: '$green60' }}
                        rightElement={<Text size="small">%</Text>}
                        onChangeText={setInputValue}
                        onBlur={handleBlurInput}
                      />
                    </XStack>
                  </XStack>
                  {slippageError && (
                    <Text size="small" variant="warning">
                      {slippageError}
                    </Text>
                  )}
                </>
              )
            }
            onToggle={handleToggleAutoSlippage}
          />
        </YStack>
      </Sheet>
    </YStack>
  );
};
