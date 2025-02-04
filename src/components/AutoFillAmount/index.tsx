import { KeyboardToolbar } from 'react-native-keyboard-controller';
import { XStack } from 'tamagui';
import { Text } from '../Text';

const AUTOFILL_PERCENT = [
  { value: 0.25, label: '25%' },
  { value: 0.5, label: '50%' },
  { value: 0.75, label: '75%' },
  { value: 1, label: 'MAX' },
];

interface AutoFillAmountProps {
  onAutoFill: (value: number) => void;
}

export const AutoFillAmount = ({ onAutoFill }: AutoFillAmountProps) => {
  return (
    <KeyboardToolbar
      showArrows={false}
      content={
        <XStack w="$full" gap="$4" pr="$4">
          {AUTOFILL_PERCENT.map(({ label, value }) => (
            <Text
              key={value}
              flex={1}
              py="$2"
              bg="$green30"
              textAlign="center"
              br="$xl"
              weight="bold"
              size="small"
              onPress={() => onAutoFill(value)}>
              {label}
            </Text>
          ))}
        </XStack>
      }
    />
  );
};
