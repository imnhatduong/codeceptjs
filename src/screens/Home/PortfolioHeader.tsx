import { XStack } from 'tamagui';
import { Text } from '@/components';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MagnifyingGlassIcon } from '@/icons';

export const PortfolioHeader = () => {
  const insets = useSafeAreaInsets();

  return (
    <XStack
      bg="$primary"
      justifyContent="space-between"
      alignItems="center"
      pt={insets.top}
      px="$6"
      pb="$4.5">
      <XStack>
        <MagnifyingGlassIcon width="$6" height="$6" />
      </XStack>

      <Text weight="bold" size="large">
        Portfolio
      </Text>

      <XStack w="$6" />
    </XStack>
  );
};
