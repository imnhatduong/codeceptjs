import {
  KeyboardGestureArea,
  KeyboardToolbar,
} from 'react-native-keyboard-controller';
import { Stack, XStack } from 'tamagui';
import { Text } from '../Text';
import { TouchableOpacity } from 'react-native-gesture-handler';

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
    <KeyboardGestureArea>
      <KeyboardToolbar
        showArrows={false}
        content={
          <XStack w="$full" gap="$4" pr="$4">
            {AUTOFILL_PERCENT.map(({ label, value }) => (
              <Stack key={value} flex={1} py="$2" bg="$green30" br="$xl">
                <TouchableOpacity
                  testID={`auto-fill-${label}`}
                  onPress={() => onAutoFill(value)}>
                  <Text textAlign="center" weight="bold" size="small">
                    {label}
                  </Text>
                </TouchableOpacity>
              </Stack>
            ))}
          </XStack>
        }
      />
    </KeyboardGestureArea>
  );
};
