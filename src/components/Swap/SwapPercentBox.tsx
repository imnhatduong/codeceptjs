import { formatPercent } from '@/utils';
import { Button } from '../Button';

type Props = {
  value: number;
  isSelected?: boolean;
  disabled?: boolean;
  onPress: (value: number) => void;
};

export const SwapPercentBox = ({
  value,
  isSelected,
  disabled,
  onPress,
}: Props) => {
  const handlePress = () => {
    onPress(value);
  };

  return (
    <Button
      disabled={disabled}
      w={68}
      minHeight={40}
      variant="ghost"
      borderWidth={1}
      borderColor="$green35"
      borderRadius="$xl"
      justifyContent="center"
      shadowColor="black"
      shadowOffset={{ width: 0, height: 3 }}
      shadowOpacity={0.5}
      shadowRadius={1}
      backgroundColor={isSelected ? '$white70' : '$green35'}
      elevationAndroid={5}
      alignItems="center"
      textStyle={{ size: 'small' }}
      onPress={handlePress}>
      {formatPercent(value)}
    </Button>
  );
};
