import {
  styled,
  XStack,
  XStackProps,
  RadioGroup as TRadioGroup,
  createStyledContext,
  withStaticProperties,
} from 'tamagui';
import { Text } from '../Text';
import { Check } from '@tamagui/lucide-icons';

const RadioGroupContext = createStyledContext({
  value: null,
});

const StyledRadioGroup = styled(TRadioGroup, {
  context: RadioGroupContext,
});

interface RadioProps extends XStackProps {
  label: string;
  value: string;
  showIndicator?: boolean;
}

const Radio = ({
  label,
  value,
  showIndicator = true,
  ...props
}: RadioProps) => {
  const isSelected = RadioGroupContext.useStyledContext().value === value;

  return (
    <XStack
      key={value}
      flex={1}
      py="$2.5"
      alignItems="center"
      justifyContent="space-between"
      borderRadius="$xl"
      pressStyle={{
        bg: '$white70',
      }}
      {...props}>
      <Text weight="medium">{label}</Text>

      {isSelected && showIndicator ? <Check size={16} /> : <XStack />}
    </XStack>
  );
};

export const RadioGroup = withStaticProperties(StyledRadioGroup, {
  Item: Radio,
});
