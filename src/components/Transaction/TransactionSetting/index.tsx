import { useEffect, useState } from 'react';
import { SolanaTxMode } from '@defi-app/sdk';
import { useShallow } from 'zustand/react/shallow';
import { XStack, YStack } from 'tamagui';

// Constants
import { MAX_SLIPPAGE, MIN_SLIPPAGE, SWAP_MODES } from '@/constants';

// Components
import { Sheet } from '../../Sheet';
import { Text } from '../../Text';
import { SegmentedControl } from '../../SegmentControl';
import { InputField } from '../../InputField';
import { TransactionSettingItem } from './TransactionSettingItem';
import { TransactionPercentBox } from './TransactionPercentBox';

// Stores
import { useSwapStore } from '@/stores';

// APIs
import { useGetUserDefiProfile, useUpdateUserSlippage } from '@/apis';

type Props = { isOpen?: boolean; onOpenChange: (value: boolean) => void };

export const TransactionSetting = ({ isOpen = false, onOpenChange }: Props) => {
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

  const handleUpdateSlippage = (value: number | null) => {
    setSlippageError(null);

    // Optimistic update
    setInputValue(value ? (value * 100).toString() : '');

    if (value !== userDefi?.slippage) {
      updateUserSlippage(value, {
        onError: () => {
          // Rollback on error
          setInputValue(
            userDefi?.slippage ? (userDefi.slippage * 100).toString() : '',
          );
        },
      });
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
    <Sheet
      snapPoints={[58]}
      hasHandle
      isOpen={isOpen}
      onOpenChange={onOpenChange}>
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

        <TransactionSettingItem
          title="Automatic slippage"
          description="Get the best slippage tolerance for your quote."
          defaultChecked={isAutoSlippage}
          footerContent={
            isAutoSlippage ? (
              <XStack
                w="$full"
                alignItems="center"
                justifyContent="space-between">
                <Text flex={1}>Slippage tolerance</Text>
                <Text size="small" opacity={0.8}>
                  1%
                </Text>
              </XStack>
            ) : (
              <>
                <Text>Slippage tolerance</Text>
                <XStack justifyContent="space-between">
                  <XStack
                    flex={1}
                    gap="$2"
                    pr="$5"
                    justifyContent="space-between">
                    {[0.0025, 0.005, 0.01].map(value => {
                      const isSelected =
                        inputValue === (value * 100).toString();

                      return (
                        <XStack key={value} width="30%">
                          <TransactionPercentBox
                            value={value}
                            isSelected={isSelected}
                            onPress={handleUpdateSlippage}
                          />
                        </XStack>
                      );
                    })}
                  </XStack>
                  <XStack w={90}>
                    <InputField
                      testID="slippage-input"
                      defaultValue={inputValue}
                      disabled={isLoadingUpdateSlippage}
                      size="small"
                      keyboardType="decimal-pad"
                      inputMode="decimal"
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
  );
};
