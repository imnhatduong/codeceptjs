import { Button, InputField, Sheet, Text } from '@/components';
import { useState } from 'react';
import { YStack } from 'tamagui';

export const PortfolioThresholdAmount = () => {
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const handleOpenSheet = () => {
    setIsSheetOpen(true);
  };

  return (
    <>
      <Button
        fit
        variant="secondary"
        px="$3"
        py="$2"
        minHeight="auto"
        backgroundColor="$white70"
        textStyle={{ size: 'tiny', weight: 'medium' }}
        onPress={handleOpenSheet}>
        Hide &lt; $0.10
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
          />
          <Button disabled>Save</Button>
        </YStack>
      </Sheet>
    </>
  );
};
