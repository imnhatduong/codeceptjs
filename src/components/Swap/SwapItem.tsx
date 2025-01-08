import { useMemo, useState } from 'react';
import { Pressable } from 'react-native';

// Logic
import { useSearchAssetTokens } from '@/apis';
import { sortByPopularAssetIds } from '@/utils';

// Constants
import { DEFAULT_CHAIN_LIST } from '@/constants';

// Components
import { XStack, YStack } from 'tamagui';
import { ChevronDownIcon } from '@/icons';
import { InputField } from '../InputField';
import { TokenSelection } from '../TokenSelection';
import { Text } from '../Text';
import { Sheet } from '../Sheet';

// TODO: Handle to use real data
export const SwapItem = () => {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [selectedChain, setSelectedChain] = useState(DEFAULT_CHAIN_LIST[0]);
  const [query, setQuery] = useState('');

  const { data = [], isPending } = useSearchAssetTokens(
    query || '',
    selectedChain?.chainId?.toString() || '',
  );

  const dataTransformed = useMemo(() => sortByPopularAssetIds(data), [data]);

  const handleOpenSelectToken = () => {
    setIsSheetOpen(true);
  };

  const handleSelectToken = (apiSymbol: string) => {
    // TODO handle select token
    setIsSheetOpen(false);
  };

  const handleClearSearch = () => {
    setQuery('');
  };

  return (
    <YStack flex={1}>
      {isSheetOpen && (
        <Sheet
          isOpen={isSheetOpen}
          snapPoints={[92]}
          onOpenChange={setIsSheetOpen}>
          <TokenSelection
            selectedChain={selectedChain.name}
            tokens={dataTransformed}
            onSearch={setQuery}
            isLoading={isPending}
            value={query}
            hideChainList
            onSelectChain={setSelectedChain}
            onSelectToken={handleSelectToken}
            onClearSearch={handleClearSearch}
          />
        </Sheet>
      )}
      <Pressable onPress={handleOpenSelectToken}>
        <XStack
          alignItems="center"
          justifyContent="space-between"
          py="$4"
          px="$5"
          borderTopLeftRadius="$4"
          borderTopRightRadius="$4"
          bg="$green50">
          <Text>Select token</Text>
          <ChevronDownIcon color="white" />
        </XStack>
      </Pressable>

      <XStack
        justifyContent="space-between"
        mt="$0.5"
        pb="$4"
        borderBottomLeftRadius="$4"
        borderBottomRightRadius="$4"
        bg="$green50">
        <YStack flex={1}>
          <InputField
            size="large"
            hintText="111"
            fontFamily="$heading"
            hintTextProps={{
              weight: 'medium',
              variant: 'default',
              opacity: 0.5,
            }}
            frameProps={{
              bg: 'transparent',
              bw: 0,
              mt: -10,
            }}
            keyboardType="decimal-pad"
            inputMode="decimal"
            returnKeyType="done"
            placeholder="0"
          />
        </YStack>
        <XStack minWidth="$15" p="$4">
          <Text color="white" opacity={0.8} size="small">
            Max:
          </Text>
          <Text color="white" size="small">
            11.22
          </Text>
        </XStack>
      </XStack>
    </YStack>
  );
};
