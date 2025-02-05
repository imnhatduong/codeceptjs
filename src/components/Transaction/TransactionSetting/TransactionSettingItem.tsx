import { XStack, YStack } from 'tamagui';
import { Text } from '../../Text';
import { Switch } from '../../Switch';

type Props = {
  title: string;
  description: string;
  defaultChecked?: boolean;
  footerContent?: JSX.Element;
  onToggle: (value: boolean) => void;
};

export const TransactionSettingItem = ({
  title,
  description,
  defaultChecked,
  footerContent,
  onToggle,
}: Props) => {
  return (
    <YStack bw="$px" borderColor="$green35" p="$4" br="$4">
      <XStack justifyContent="space-between">
        <YStack flex={1} pr="$4">
          <Text weight="medium">{title}</Text>
          <Text size="small" opacity={0.8} mt="$2">
            {description}
          </Text>
        </YStack>
        <XStack h="$6">
          <Switch
            py={4}
            px={3}
            defaultChecked={defaultChecked}
            onChange={onToggle}
          />
        </XStack>
      </XStack>
      {footerContent && (
        <YStack btw="$px" borderColor="$green35" mt="$4" pt="$4" gap="$4">
          {footerContent}
        </YStack>
      )}
    </YStack>
  );
};
