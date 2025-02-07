import React, { useState } from 'react';
import { XStack } from 'tamagui';
import { Sheet } from '../Sheet';
import { Text } from '../Text';
import { truncateCode } from '@/utils';
import { Check, ChevronDown } from '@tamagui/lucide-icons';

export interface SelectValue {
  icon: JSX.Element;
  value: string;
}

interface WalletsSelectProps {
  options: SelectValue[];
  defaultValue?: SelectValue;
  onSelect: (value: string) => void;
}

export const WalletsSelect: React.FC<WalletsSelectProps> = ({
  options,
  defaultValue,
  onSelect,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(
    defaultValue?.value || '',
  );

  const handleOptionSelect = (option: string) => {
    setSelectedOption(option);
    setIsOpen(false);
    onSelect(option);
  };

  const handleOpenSheet = () => {
    setIsOpen(true);
  };

  return (
    <XStack>
      <XStack
        testID="wallet-select"
        borderWidth="$px"
        borderColor="$borderPrimary"
        backgroundColor="$primary"
        justifyContent="space-between"
        alignItems="center"
        borderRadius="$xl"
        py="$2.5"
        px="$4"
        width="$full"
        onPress={handleOpenSheet}>
        <XStack alignItems="center">
          {selectedOption && (
            <XStack width="$6" height="$6" alignItems="center" marginRight="$2">
              {defaultValue?.icon}
            </XStack>
          )}
          <Text weight="medium">
            {selectedOption ? truncateCode(selectedOption) : 'Connect a wallet'}
          </Text>
        </XStack>
        <ChevronDown size={18} />
      </XStack>

      <Sheet isOpen={isOpen} onOpenChange={setIsOpen} snapPoints={[40]}>
        {options.map(option => (
          <XStack
            testID="sheet-option"
            key={option.value}
            borderBottomWidth="$px"
            borderColor="$green70"
            py="$3"
            justifyContent="space-between"
            alignItems="center"
            onPress={() => handleOptionSelect(option.value)}>
            <XStack>
              <XStack
                width="$6"
                height="$6"
                alignItems="center"
                marginRight="$4">
                {option?.icon}
              </XStack>
              <Text>{truncateCode(option.value)}</Text>
            </XStack>
            {selectedOption === option.value && <Check size={20} />}
          </XStack>
        ))}
      </Sheet>
    </XStack>
  );
};
