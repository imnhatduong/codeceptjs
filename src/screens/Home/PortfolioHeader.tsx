import { XStack } from 'tamagui';
import { Text } from '@/components';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomTabHeaderProps } from '@react-navigation/bottom-tabs';

// Constants
import { SCREENS, STATUS_BAR_SPACE } from '@/constants';
import { Search } from '@tamagui/lucide-icons';

export const PortfolioHeader = ({ navigation }: BottomTabHeaderProps) => {
  const insets = useSafeAreaInsets();

  return (
    <XStack
      bg="$primary"
      justifyContent="space-between"
      alignItems="center"
      pt={insets.top + STATUS_BAR_SPACE}
      px="$6"
      pb="$4.5">
      <XStack
        testID="search-button"
        onPress={() => {
          navigation.navigate(SCREENS.ASSET_STACK, {
            screen: SCREENS.ASSET_SEARCH,
          });
        }}>
        <Search width="$6" height="$6" />
      </XStack>

      <Text weight="bold" size="large">
        Portfolio
      </Text>

      <XStack w="$6" />
    </XStack>
  );
};
