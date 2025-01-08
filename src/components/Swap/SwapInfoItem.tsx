import { YStack, YStackProps } from 'tamagui';
import { Text } from '../Text';

type Props = {
  title: string;
  value: string | JSX.Element;
} & YStackProps;

export const SwapInfoItem = ({ title, value, ...rest }: Props) => (
  <YStack
    flex={1}
    p="$4"
    gap="$2"
    bg="$green70"
    borderColor="$white60"
    {...rest}>
    <Text size="small" weight="medium">
      {title}
    </Text>
    <Text size="small" weight="medium" opacity={0.8}>
      {value}
    </Text>
  </YStack>
);
