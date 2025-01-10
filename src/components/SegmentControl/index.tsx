import { useState } from 'react';
import { XStack } from 'tamagui';
import { Button } from '../Button';

interface SegmentedControlProps {
  options: { label: string; value: string }[];
  defaultValue?: string;
  onChange?: (selected: string) => void;
}

export const SegmentedControl = ({
  options,
  defaultValue = options[0].value,
  onChange,
}: SegmentedControlProps) => {
  const [selected, setSelected] = useState<string>(defaultValue);

  const handleSelect = (option: string) => {
    setSelected(option);
    onChange?.(option);
  };

  return (
    <XStack
      alignSelf="flex-start"
      backgroundColor="$white70"
      gap="$1"
      p="$1"
      borderRadius="$8"
      borderWidth="$px"
      borderColor="$borderPrimary">
      {options.map(({ label, value }) => {
        const isSelected = selected === value;

        return (
          <Button
            key={value}
            fit
            minHeight="auto"
            px="$4"
            py="$2"
            borderRadius="$5"
            bg={isSelected ? '$white10' : 'transparent'}
            textStyle={{
              size: 'small',
              color: isSelected ? '$black10' : '$white10',
              opacity: isSelected ? 1 : 0.8,
            }}
            onPress={() => handleSelect(value)}>
            {label}
          </Button>
        );
      })}
    </XStack>
  );
};
