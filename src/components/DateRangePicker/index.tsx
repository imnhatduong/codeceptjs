import { Calendar } from '@tamagui/lucide-icons';
import { useState } from 'react';
import { Button } from '../Button';
import { RadioGroup } from '../Radio';
import { Sheet } from '../Sheet';
import { CustomDateRangeInput } from './CustomDateRangeInput';
import { FILTER_TIME, TRANSACTION_FILTER_TIME } from '@/constants';

interface DateRangePickerProps {
  duration: string;
  onSetDuration: (value: string) => void;
  onSetDateRange: (value: [Date | null, Date | null]) => void;
}

export const DateRangePicker = ({
  duration,
  onSetDuration,
  onSetDateRange,
}: DateRangePickerProps) => {
  const [isOpenDateRangePicker, setIsOpenDateRangePicker] = useState(false);
  const [isOpenCustomDateRange, setIsOpenCustomDateRange] = useState(false);

  const handleDurationChange = (value: string) => {
    if (value === FILTER_TIME.CUSTOM) {
      setIsOpenCustomDateRange(true);
    } else {
      setIsOpenCustomDateRange(false);
      onSetDuration(value);
      setIsOpenDateRangePicker(false);
    }
  };

  const handleApplyDateRange = (value: [Date | null, Date | null]) => {
    onSetDuration(FILTER_TIME.CUSTOM);
    setIsOpenCustomDateRange(false);
    setIsOpenDateRangePicker(false);
    onSetDateRange(value);
  };

  return (
    <>
      <Button
        testID="calendar-button"
        fit
        variant="secondary"
        bg={duration === FILTER_TIME.ALL_TIME ? '$white70' : '$white60'}
        minHeight="auto"
        py="$1.5"
        px="$5"
        textStyle={{ size: 'small' }}
        onPress={() => setIsOpenDateRangePicker(true)}>
        <Calendar size={18} />
      </Button>
      <Sheet
        hasHandle
        isOpen={isOpenDateRangePicker}
        snapPoints={[50]}
        onOpenChange={setIsOpenDateRangePicker}
        sheetStyle={{
          paddingHorizontal: '$3',
        }}>
        <RadioGroup
          testID="filter-sheet"
          w="$full"
          value={duration}
          onValueChange={handleDurationChange}>
          {Object.values(TRANSACTION_FILTER_TIME).map(({ label, value }) => (
            <RadioGroup.Item
              testID="filter-sheet-item"
              key={value}
              label={label}
              value={value}
              onPress={() => handleDurationChange(value)}
              paddingHorizontal="$3"
            />
          ))}
        </RadioGroup>
      </Sheet>
      <CustomDateRangeInput
        isOpenDateRange={isOpenCustomDateRange}
        setIsOpenDateRange={setIsOpenCustomDateRange}
        onSelect={handleApplyDateRange}
      />
    </>
  );
};
