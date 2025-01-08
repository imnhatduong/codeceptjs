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
import { ArrowLeftRight } from '@tamagui/lucide-icons';
import { Button } from '@/components/Button';

type Props = {
  hasSwapUSD?: boolean;
  onSelectToken: (apiSymbol: string) => void;
};

// TODO: Handle to use real data
export const SwapItem = ({ hasSwapUSD = false, onSelectToken }: Props) => {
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
    onSelectToken(apiSymbol);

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
        pb="$2"
        borderBottomLeftRadius="$4"
        borderBottomRightRadius="$4"
        bg="$green50">
        <YStack flex={1}>
          <InputField
            size="large"
            hintText="-"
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
        {hasSwapUSD && (
          <XStack h={44} p="$4">
            <Button
              borderColor="$green25"
              bw={1}
              bg="#0F241D"
              variant="ghost"
              py="$2"
              fit
              borderRadius="$8">
              <XStack alignItems="center" gap="$1" px="$4">
                <ArrowLeftRight size={14} />
                <Text weight="medium">USD</Text>
              </XStack>
            </Button>
          </XStack>
        )}
      </XStack>
    </YStack>
  );
};
