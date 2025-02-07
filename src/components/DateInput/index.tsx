import { Calendar } from '@tamagui/lucide-icons';
import DatePicker from 'react-native-date-picker';
import { useState } from 'react';
import { Button } from '../Button';
import { formatSelectedDate } from '@/utils';

interface DateInputProps {
  placeholder: string;
  selectedDate: Date | null;
  onDateChange: (date: Date) => void;
}

export const DateInput = ({
  placeholder,
  selectedDate,
  onDateChange,
}: DateInputProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        testID="select-date-button"
        variant="outline"
        px="$4"
        justifyContent="space-between"
        textStyle={{ size: 'small', opacity: selectedDate ? 1 : 0.5 }}
        endIcon={<Calendar size={16} />}
        onPress={() => setIsOpen(true)}>
        {selectedDate ? formatSelectedDate(selectedDate) : placeholder}
      </Button>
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
