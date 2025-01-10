import { TRANSACTION_FILTER_TYPE } from '@/constants';
import { XStack } from 'tamagui';
import { Button } from '../../Button';

interface TransactionFilterTypesProps {
  selectedTypes: string[];
  onSelectTypes: (value: string[]) => void;
}

export const TransactionFilterTypes = ({
  selectedTypes,
  onSelectTypes,
}: TransactionFilterTypesProps) => {
  const handleSelectFilterType = (value: string) => {
    if (value === 'All') {
      return onSelectTypes([]);
    }

    if (selectedTypes.includes(value)) {
      return onSelectTypes(selectedTypes.filter(type => type !== value));
    }

    return onSelectTypes([...selectedTypes, value]);
  };

  return (
    <XStack gap="$2" flex={1}>
      {TRANSACTION_FILTER_TYPE.map(({ icon, value }) => {
        const isSelected =
          value === 'All'
            ? !selectedTypes.length
            : selectedTypes.includes(value);

        return (
          <Button
            key={value}
            fit
            variant="secondary"
            bg="$white70"
            flex={1}
            minHeight="auto"
            py="$1.5"
            textStyle={{ size: 'small' }}
            {...(isSelected && {
              bg: '$white60',
            })}
            onPress={() => handleSelectFilterType(value)}>
            {icon}
          </Button>
        );
      })}
    </XStack>
  );
};
