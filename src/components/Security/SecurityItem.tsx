import { XStack, YStack } from 'tamagui';
import { Text } from '../Text';
import { Switch } from '../Switch';
import { TouchableOpacity } from 'react-native';

type Props = {
  title: string;
  description: string;
  isChecked: boolean;
  icon: JSX.Element;
  label?: string;
  onChange: () => void;
  onDetail?: () => void;
};

export const SecurityItem = ({
  title,
  description,
  isChecked,
  icon,
  label,
  onChange,
  onDetail,
}: Props) => (
  <XStack alignItems="center" gap="$4">
    <YStack
      w="$7"
      h="$7"
      br="$circle"
      bw="$px"
      borderColor="$green35"
      ai="center"
      jc="center">
      {icon}
    </YStack>
    <YStack f={1}>
      <TouchableOpacity onPress={() => onDetail?.()}>
        <XStack ai="center" gap="$3">
          <Text weight="bold">{title}</Text>
          {label && (
            <Text
              br="$4"
              bg="$green70"
              px="$2"
              py="$0.5"
              weight="medium"
              size="small"
              color="$green15">
              {label}
            </Text>
          )}
        </XStack>
        <Text size="small" opacity={0.8} mt="$2" f={1}>
          {description}
        </Text>
      </TouchableOpacity>
    </YStack>
    <YStack>
      <Switch
        checked={isChecked}
        w={47}
        h="$7"
        thumbProps={{ size: '$9' }}
        testID="security-switch"
        onChange={onChange}
      />
    </YStack>
  </XStack>
);
