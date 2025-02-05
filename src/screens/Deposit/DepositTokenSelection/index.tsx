import { useMemo, useState } from 'react';
import { YStack } from 'tamagui';

// Component
import { Text, TokenSelection } from '@/components';

// Constants
import { DEFAULT_CHAIN_LIST, SCREENS } from '@/constants';

// Interfaces
import { DepositStackScreenProps } from '@/interfaces';

// API calls
import { useSearchAssetTokens } from '@/apis';

// Utils
import { sortByPopularAssetIds } from '@/utils';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type DepositTokenSelectionProps = DepositStackScreenProps<
  typeof SCREENS.DEPOSIT_TOKEN_SELECTION
>;

export const DepositTokenSelectionScreen = ({
  navigation,
}: DepositTokenSelectionProps) => {
  const insets = useSafeAreaInsets();
  const [selectedChain, setSelectedChain] = useState(DEFAULT_CHAIN_LIST[0]);
  const [query, setQuery] = useState('');

  const { data = [], isPending } = useSearchAssetTokens(
    query || '',
    selectedChain?.chainId?.toString() || '',
  );

  const dataTransformed = useMemo(() => sortByPopularAssetIds(data), [data]);

  const handleSelectToken = (apiSymbol: string) => {
    navigation.navigate(SCREENS.DEPOSIT_TOKEN_WALLET_CONNECT, {
      apiSymbol,
      chainId: selectedChain.chainId,
    });
  };

  return (
    <YStack
      w="$full"
      flex={1}
      bg="$primary"
      px="$6"
      gap="$4"
      pb={insets.bottom}>
      <YStack gap="$2">
        <Text size="extraLarge" weight="bold">
          Deposit crypto
        </Text>
        <Text size="small" opacity={0.8}>
          Select the token you’d like to deposit
        </Text>
      </YStack>

      <TokenSelection
        selectedChain={selectedChain.name}
        tokens={dataTransformed}
        onSearch={setQuery}
        isLoading={isPending}
        onSelectChain={setSelectedChain}
        onSelectToken={handleSelectToken}
      />
    </YStack>
  );
};
