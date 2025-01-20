import { formatPercent } from '@/utils';
import { Button } from '../../Button';

type Props = {
  value: number;
  isSelected?: boolean;
  disabled?: boolean;
  onPress: (value: number) => void;
};

export const TransactionPercentBox = ({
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
      minHeight={40}
      variant="secondary"
      borderWidth={1}
      borderColor="$green35"
      shadowColor="black"
      borderRadius="$xl"
      justifyContent="center"
      backgroundColor={isSelected ? '$green60' : '$green35'}
      alignItems="center"
      textStyle={{ size: 'small' }}
      onPress={handlePress}>
      {formatPercent(value)}
    </Button>
  );
};
