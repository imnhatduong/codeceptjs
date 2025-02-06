import { Stack, XStack, YStack, YStackProps } from 'tamagui';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackHeaderProps } from '@react-navigation/native-stack';
import { BottomTabHeaderProps } from '@react-navigation/bottom-tabs';

// Constants
import { QUERY_KEY, SCREENS, STATUS_BAR_SPACE } from '@/constants';

// Icons
import { ArrowLeft, X } from '@tamagui/lucide-icons';

// Components
import { Text } from '../Text';

// Config
import { queryClient } from '@/configs';

export const DashboardHeader = (
  props: (NativeStackHeaderProps | BottomTabHeaderProps) & {
    title?: string;
    hasBack?: boolean;
    hasCloseIcon?: boolean;
    headerStyle?: YStackProps;
    onGoBack?: () => void;
  },
) => {
  const insets = useSafeAreaInsets();
  const {
    navigation,
    route,
    title,
    hasBack = true,
    hasCloseIcon = false,
    headerStyle,
    onGoBack,
  } = props;

  const handleGoBack = () => {
    onGoBack ? onGoBack() : navigation.goBack();
  };

  const handleClose = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: SCREENS.BOTTOM_TAB }],
    });
    queryClient.invalidateQueries({ queryKey: QUERY_KEY.ACCOUNT_PORTFOLIO });
  };

  return (
    <YStack pt={insets.top + STATUS_BAR_SPACE} bg="$primary" {...headerStyle}>
      <XStack
        justifyContent="space-between"
        alignItems="center"
        paddingHorizontal="$6"
        marginBottom="$4.5">
        <Stack minWidth="$4">
          {hasBack && (
            <Stack onPress={handleGoBack} testID="back-button">
              <ArrowLeft size={24} />
            </Stack>
          )}
        </Stack>
        <Text weight="bold" size="large">
          {title || route.name}
        </Text>
        <Stack minWidth="$4">
          {hasCloseIcon && (
            <Stack onPress={handleClose} testID="close-button">
              <X size={24} />
            </Stack>
          )}
        </Stack>
      </XStack>
    </YStack>
  );
};
