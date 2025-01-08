import { Stack, XStack, YStack } from 'tamagui';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackHeaderProps } from '@react-navigation/native-stack';
import { BottomTabHeaderProps } from '@react-navigation/bottom-tabs';

// Icons
import { ArrowLeftIcon, CloseIcon } from '@/icons';

import { Text } from '../Text';

export const DashboardHeader = (
  props: (NativeStackHeaderProps | BottomTabHeaderProps) & {
    title?: string;
    haveBack?: boolean;
    haveCloseIcon?: boolean;
  },
) => {
  const insets = useSafeAreaInsets();
  const {
    navigation,
    route,
    title,
    haveBack = true,
    haveCloseIcon = false,
  } = props;

  return (
    <YStack pt={insets.top + 24} bg="$primary">
      <XStack
        justifyContent="space-between"
        alignItems="center"
        paddingHorizontal="$6"
        marginBottom="$4.5">
        <Stack minWidth="$4">
          {haveBack && (
            <Stack onPress={navigation.goBack}>
              <ArrowLeftIcon />
            </Stack>
          )}
        </Stack>
        <Text weight="bold" size="large">
          {title || route.name}
        </Text>
        <Stack minWidth="$4">
          {haveCloseIcon && (
            <Stack onPress={navigation.goBack}>
              <CloseIcon />
            </Stack>
          )}
        </Stack>
      </XStack>
    </YStack>
  );
};
