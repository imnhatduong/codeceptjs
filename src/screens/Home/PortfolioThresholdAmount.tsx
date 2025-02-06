import { YStack } from 'tamagui';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

import { Button, InputField, Sheet, Text } from '@/components';
import { QUERY_KEY } from '@/constants';
import { DefiUser } from '@/interfaces';
import { formatUsdShort } from '@/utils';
import { useUpdateUserDustThreshold } from '@/apis';

interface PortfolioThresholdAmountProps {
  threshold: number;
  disabled?: boolean;
}

export const PortfolioThresholdAmount = ({
  threshold,
  disabled,
}: PortfolioThresholdAmountProps) => {
  const queryClient = useQueryClient();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [value, setValue] = useState(threshold.toString());

  const { mutate: updateDustThreshold, isPending } =
    useUpdateUserDustThreshold();

  const isDisabledSubmit = value === threshold.toString() || isPending;

  const handleOpenSheet = () => {
    setIsSheetOpen(true);
  };

  const handleSubmitSuccess = (_: unknown, dustThreshold: number | null) => {
    setIsSheetOpen(false);
    queryClient.invalidateQueries({
      queryKey: [QUERY_KEY.ACCOUNT_PORTFOLIO],
    });
    queryClient.invalidateQueries({
      queryKey: [QUERY_KEY.DETAIL_PORTFOLIO],
    });
    queryClient.setQueryData(
      [QUERY_KEY.USER_DEFI_PROFILE],
      (oldData: DefiUser) => ({
        ...oldData,
        dustThreshold,
      }),
    );
  };

  const handleSubmit = () => {
    updateDustThreshold(value ? Number(value) : null, {
      onSuccess: handleSubmitSuccess,
    });
  };

  useEffect(() => {
    // Reset the init value if close the sheet
    if (!isSheetOpen) {
      setValue(threshold.toString());
    }
  }, [isSheetOpen, threshold]);

  return (
    <>
      <Button
        fit
        disabled={disabled}
        variant="secondary"
        px="$3"
        py="$2"
        minHeight="auto"
        backgroundColor="$white70"
        textStyle={{ size: 'tiny', weight: 'medium' }}
        onPress={handleOpenSheet}>
        Hide &lt; {formatUsdShort(threshold)}
      </Button>
      <Sheet
        isOpen={isSheetOpen}
        hasHandle
        snapPoints={[35]}
        onOpenChange={setIsSheetOpen}>
        <YStack gap="$4" pt="$2">
          <YStack gap="$2">
            <Text weight="medium">Hide small balances</Text>
            <Text size="small">
              Set a threshold to hide small balances (dust) from your portfolio
              view.
            </Text>
          </YStack>
          <InputField
            size="small"
            keyboardType="decimal-pad"
            inputMode="decimal"
            returnKeyType="done"
            frameProps={{ py: '$1' }}
            leftElement={
              <Text variant="inactive" size="small">
                $
              </Text>
            }
            defaultValue={value}
            onSubmitEditing={handleSubmit}
            onChangeText={setValue}
          />
          <Button
            disabled={isDisabledSubmit}
            isLoading={isPending}
            onPress={handleSubmit}>
            Save
          </Button>
        </YStack>
      </Sheet>
    </>
  );
};
