import React, { useState } from 'react';
import { XStack } from 'tamagui';
import { Sheet } from '../Sheet';
import { Text } from '../Text';
import { truncateCode } from '@/utils';
import { ChevronDownIcon } from '@/icons';

export interface SelectValue {
  icon: JSX.Element;
  value: string;
}

interface WalletsSelectProps {
  options: SelectValue[];
  defaultValue?: SelectValue;
}

export const WalletsSelect: React.FC<WalletsSelectProps> = ({
  options,
  defaultValue,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(
    defaultValue?.value || '',
  );

  const handleOptionSelect = (option: string) => {
    setSelectedOption(option);
    setIsOpen(false);
  };

  const handleOpenSheet = () => {
    setIsOpen(true);
  };

  return (
    <XStack>
      <XStack
        backgroundColor="$primary"
        justifyContent="space-between"
        alignItems="center"
        borderRadius="$3"
        pl="$6"
        pr="$6"
        width="$full"
        height="$12"
        onPress={handleOpenSheet}>
        <XStack gap="$4">
          {defaultValue?.icon}
          <Text>{truncateCode(selectedOption)}</Text>
        </XStack>
        <ChevronDownIcon />
      </XStack>

      <Sheet isOpen={isOpen} onOpenChange={setIsOpen} snapPoints={[40]}>
        {options.map(option => (
          <XStack
            key={option.value}
            borderBottomWidth="$px"
            borderColor="$green70"
            pb="$6"
            onPress={() => handleOptionSelect(option.value)}>
            <XStack width="$6" height="$6" alignItems="center">
              {defaultValue?.icon}
            </XStack>
            <Text>{truncateCode(option.value, 14, 18)}</Text>
          </XStack>
        ))}
      </Sheet>
    </XStack>
  );
};
