import { Stack, XStack, YStack } from 'tamagui';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackHeaderProps } from '@react-navigation/native-stack';

// Icons
import { ArrowLeftIcon, Logo } from '@/icons';

export const HeaderBase = (props: NativeStackHeaderProps) => {
  const insets = useSafeAreaInsets();
  const { navigation } = props;

  return (
    <YStack paddingTop={insets.top} bg="$primary">
      <XStack
        justifyContent="space-between"
        alignItems="center"
        paddingHorizontal="$6"
        marginBottom="$4.5">
        <Stack minWidth="$4">
          <Stack onPress={navigation.goBack}>
            <ArrowLeftIcon />
          </Stack>
        </Stack>
        <Logo />
        <Stack minWidth="$4" />
      </XStack>
    </YStack>
  );
};
