import { XStack, YStack } from 'tamagui';
import { Text } from '../Text';

type Props = {
  icon?: JSX.Element;
  value: string;
  bridgeIcon?: JSX.Element;
  subText?: JSX.Element;
  opacity?: number;
  w?: number | string;
} & React.ComponentProps<typeof XStack>;

export const RoutingItem = ({
  icon,
  opacity = 1,
  value,
  bridgeIcon,
  subText,
  w = 264,
}: Props) => (
  <XStack
    alignItems="center"
    justifyContent="space-between"
    w={w}
    py="$3"
    px="$2"
    br="$4"
    opacity={opacity}
    bw={1}
    borderColor="$white60"
    bg="$green25"
    testID="routing-item-container">
    <XStack alignItems="center" gap="$2">
      <YStack>
        <XStack
          w="$9"
          h="$9"
          borderRadius="$circle"
          bg="$white60"
          justifyContent="center"
          alignItems="center">
          {icon}
        </XStack>
        {bridgeIcon && (
          <XStack
            w="$3.5"
            h="$3.5"
            borderRadius="$circle"
            bg="$green25"
            justifyContent="center"
            position="absolute"
            b={-4}
            r={0}
            alignItems="center">
            {bridgeIcon}
          </XStack>
        )}
      </YStack>
      <YStack flex={1}>
        <Text weight="medium" size="small">
          {value}
        </Text>
        {subText && subText}
      </YStack>
    </XStack>
  </XStack>
);
