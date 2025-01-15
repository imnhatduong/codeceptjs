import { XStack, YStack } from 'tamagui';
import { Sheet } from '../Sheet';
import { Text } from '../Text';
import { DateInput } from '../DateInput';
import { Button } from '../Button';
import { useState } from 'react';

interface DateRangInputProps {
  isOpenDateRange: boolean;
  setIsOpenDateRange: (isOpen: boolean) => void;
  onSelect: (value: [Date | null, Date | null]) => void;
}

export const CustomDateRangeInput = ({
  isOpenDateRange,
  setIsOpenDateRange,
  onSelect,
}: DateRangInputProps) => {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleApplyDateRange = () => {
    if (startDate && endDate && startDate >= endDate) {
      setError('Start date must be earlier than end date.');
      return;
    }

    setError(null);
    onSelect([startDate, endDate]);
  };

  return (
    <Sheet
      isOpen={isOpenDateRange}
      snapPoints={[40]}
      onOpenChange={setIsOpenDateRange}>
      <YStack gap="$4">
        <Text w="$full" textAlign="center" weight="medium">
          Custom date range
        </Text>
        <DateInput
          placeholder="Start date"
          selectedDate={startDate}
          onDateChange={setStartDate}
        />
        <DateInput
          placeholder="End date"
          selectedDate={endDate}
          onDateChange={setEndDate}
        />
        {error && (
          <Text variant="error" size="tiny">
            {error}
          </Text>
        )}

        <XStack gap="$4">
          <Button
            variant="outline"
            fit
            flex={1}
            backgroundColor="$white60"
            onPress={() => setIsOpenDateRange(false)}>
            Cancel
          </Button>
          <Button fit flex={1} onPress={handleApplyDateRange}>
            Apply
          </Button>
        </XStack>
      </YStack>
    </Sheet>
  );
};
