import { YStack, YStackProps } from 'tamagui';
import { Text } from '../Text';

type Props = {
  title: string;
  value: string | JSX.Element;
  hasUnderline?: boolean;
} & YStackProps;

export const SwapInfoItem = ({
  title,
  value,
  hasUnderline,
  ...rest
}: Props) => (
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
    {typeof value === 'string' ? (
      <Text
        size="small"
        weight="medium"
        opacity={0.8}
        textDecorationLine={hasUnderline ? 'underline' : 'none'}
        textDecorationStyle={hasUnderline ? 'dotted' : 'solid'}>
        {value}
      </Text>
    ) : (
      value
    )}
  </YStack>
);
