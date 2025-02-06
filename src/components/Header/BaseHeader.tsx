import { Stack, XStack, YStack } from 'tamagui';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackHeaderProps } from '@react-navigation/native-stack';

// Constants
import { STATUS_BAR_SPACE } from '@/constants';

// Icons
import { ArrowLeft } from '@tamagui/lucide-icons';
import { Logo } from '@/icons';

export const BaseHeader = (props: NativeStackHeaderProps) => {
  const insets = useSafeAreaInsets();
  const { navigation } = props;

  return (
    <YStack
      pt={insets.top + STATUS_BAR_SPACE}
      bg="$primary"
      testID="base-header">
      <XStack
        justifyContent="space-between"
        alignItems="center"
        paddingHorizontal="$6"
        marginBottom="$4.5">
        <Stack minWidth="$4">
          <Stack onPress={navigation.goBack} testID="back-button">
            <ArrowLeft size={24} />
          </Stack>
        </Stack>
        <Logo />
        <Stack minWidth="$4" />
      </XStack>
    </YStack>
  );
};
