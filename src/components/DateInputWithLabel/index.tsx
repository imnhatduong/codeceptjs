import DatePicker from 'react-native-date-picker';
import { useState } from 'react';
import { YStack } from 'tamagui';
import { Text } from '../Text';
import { formatSelectedDate } from '@/utils';

interface DateInputWithLabelProps {
  label: string;
  placeholder: string;
  selectedDate: Date | null;
  onDateChange: (date: Date) => void;
}

export const DateInputWithLabel = ({
  label,
  placeholder,
  selectedDate,
  onDateChange,
}: DateInputWithLabelProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <YStack gap="$1" flex={1} onPress={() => setIsOpen(true)}>
        <Text size="tiny">{label}</Text>
        <Text size="small" opacity={selectedDate ? 1 : 0.25}>
          {selectedDate ? formatSelectedDate(selectedDate) : placeholder}
        </Text>
      </YStack>
      <DatePicker
        open={isOpen}
        modal
        mode="date"
        theme="dark"
        maximumDate={new Date()}
        date={selectedDate || new Date()}
        timeZoneOffsetInMinutes={0}
        onConfirm={date => {
          setIsOpen(false);
          onDateChange(date);
        }}
        onCancel={() => setIsOpen(false)}
      />
    </>
  );
};
