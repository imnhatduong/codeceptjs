import { ReactNode } from 'react';
import { XStack, XStackProps } from 'tamagui';
import { setStringAsync } from 'expo-clipboard';

import { Text } from '../Text';
import { CopyIcon, SvgFactoryProps } from '@/icons';

interface CopyButtonProps extends XStackProps {
  value: string;
  children?: ReactNode;
  iconProps?: SvgFactoryProps;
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
      <CopyIcon mt="$2" {...iconProps} />
    </XStack>
  );
};
