import { XStack, YStack } from 'tamagui';
import { Text } from '../Text';
import { Switch } from '@/components/Switch';

type Props = {
  title: string;
  description: string;
  footerContent?: JSX.Element;
};
export const SwapSettingItem = ({
  title,
  description,
  footerContent,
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
          <Switch />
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
