import { Button } from '../Button';
import { Text } from '../Text';

type Props = {
  value: string;
  onPress: (value: number) => void;
};

export const SwapPercentBox = ({ value, onPress }: Props) => {
  const handlePress = () => {
    onPress(parseFloat(value));
  };

  return (
    <Button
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
      backgroundColor="$green35"
      elevationAndroid={5}
      alignItems="center"
      onPress={handlePress}>
      <Text size="small">{value}%</Text>
    </Button>
  );
};
