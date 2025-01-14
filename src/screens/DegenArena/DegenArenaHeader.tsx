import { STATUS_BAR_SPACE } from '@/constants';
import { ReactNode } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Stack, XStack, YStack, Image } from 'tamagui';
import { Text } from '@/components';
import { X } from '@tamagui/lucide-icons';

interface DegenArenaHeaderProps {
  title?: string;
  iconLeft?: ReactNode;
  onClose?: () => void;
}

export const DegenArenaHeader = ({
  title,
  iconLeft,
  onClose,
}: DegenArenaHeaderProps) => {
  const insets = useSafeAreaInsets();

  return (
    <YStack pt={insets.top + STATUS_BAR_SPACE} bg="transparent">
      <XStack
        justifyContent="space-between"
        alignItems="center"
        paddingHorizontal="$6"
        marginBottom="$4.5">
        <Stack minWidth="$8" alignItems="center" justifyContent="center">
          {iconLeft}
        </Stack>
        {title ? (
          <Text size="large" weight="bold">
            {title}
          </Text>
        ) : (
          <Image
            w="$11"
            h="$11"
            source={require('@/assets/images/degen-arena-logo.png')}
          />
        )}
        <Stack
          p="$2"
          br="$full"
          bw="$px"
          borderColor="#FFFFFF26"
          bg="#3F4D59"
          onPress={onClose}>
          <X size={16} />
        </Stack>
      </XStack>
    </YStack>
  );
};
