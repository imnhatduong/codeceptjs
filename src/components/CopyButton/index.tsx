import { XStack } from 'tamagui';
import { setStringAsync } from 'expo-clipboard';

import { Text } from '../Text';
import { CopyIcon } from '@/icons';

interface CopyButtonProps {
  value: string;
}

export const CopyButton = ({ value }: CopyButtonProps) => {
  const handleCopyToClipboard = async () => {
    await setStringAsync(value);
  };

  return (
    <XStack
      alignItems="center"
      gap="$2"
      pressStyle={{
        backgroundColor: '$green70',
        opacity: 0.5,
      }}
      onPress={handleCopyToClipboard}>
      <Text size="small" weight="bold">
        Copy
      </Text>
      <CopyIcon mt="$2" />
    </XStack>
  );
};
