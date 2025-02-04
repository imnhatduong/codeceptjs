import { ReactNode } from 'react';
import { GetProps, XStack, XStackProps } from 'tamagui';
import { setStringAsync } from 'expo-clipboard';
import { Copy } from '@tamagui/lucide-icons';
import { Text } from '../Text';

interface CopyButtonProps extends XStackProps {
  value: string;
  children?: ReactNode;
  iconProps?: GetProps<typeof Copy>;
}

export const CopyButton = ({
  value,
  children,
  iconProps,
  ...props
}: CopyButtonProps) => {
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
      onPress={handleCopyToClipboard}
      {...props}>
      {children ? (
        children
      ) : (
        <Text size="small" weight="bold">
          Copy
        </Text>
      )}
      <Copy size={16} {...iconProps} />
    </XStack>
  );
};
