import { X } from '@tamagui/lucide-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ReactNode } from 'react';
import { Stack, XStack, YStack } from 'tamagui';
import { STATUS_BAR_SPACE } from '@/constants';
import { Text } from '@/components';
import { Image as EImage } from 'expo-image';

interface DegenArenaHeaderProps {
  showBackground?: boolean;
  title?: string;
  iconLeft?: ReactNode;
  iconLeftWrapper?: boolean;
  showCenter?: boolean;
  onPressLeftIcon?: () => void;
  onClose?: () => void;
}

export const DegenArenaHeader = ({
  title,
  iconLeft,
  iconLeftWrapper = false,
  showCenter = true,
  showBackground = false,
  onPressLeftIcon,
  onClose,
}: DegenArenaHeaderProps) => {
  const insets = useSafeAreaInsets();

  return (
    <YStack
      pt={insets.top + STATUS_BAR_SPACE}
      {...(showBackground && { backgroundColor: '$primary' })}>
      <XStack
        position="relative"
        justifyContent="space-between"
        alignItems="center"
        paddingHorizontal="$6"
        marginBottom="$4.5">
        {iconLeft && onPressLeftIcon && (
          <Stack
            zIndex={1}
            position="absolute"
            left="$5"
            {...(iconLeftWrapper && {
              p: '$2',
              br: '$full',
              bw: '$px',
              borderColor: '#FFFFFF26',
              bg: '#3F4D59',
            })}
            alignItems="center"
            justifyContent="center"
            onPress={onPressLeftIcon}>
            {iconLeft}
          </Stack>
        )}
        {showCenter ? (
          title ? (
            <Text flex={1} textAlign="center" size="large" weight="bold">
              {title}
            </Text>
          ) : (
            <Stack flex={1} alignItems="center">
              <EImage
                source={require('@/assets/images/arena-symbol.webp')}
                style={{
                  width: 44,
                  height: 44,
                }}
              />
            </Stack>
          )
        ) : (
          <Stack w="$10" h="$10" />
        )}
        {onClose && (
          <Stack
            position="absolute"
            right="$5"
            p="$2"
            br="$full"
            bw="$px"
            borderColor="#FFFFFF26"
            bg="#3F4D59"
            onPress={onClose}>
            <X size={16} />
          </Stack>
        )}
      </XStack>
    </YStack>
  );
};
