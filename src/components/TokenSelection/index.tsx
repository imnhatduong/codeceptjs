import { useState } from 'react';
import { Image, ScrollView, Spinner, XStack, YStack } from 'tamagui';
import { FlashList } from '@shopify/flash-list';

import { DEFAULT_CHAIN_LIST } from '@/constants';
import { AssetItem, ChainItem } from '@/interfaces';

import { ChevronRightIcon, CloseIcon, MagnifyingGlassIcon } from '@/icons';
import { InputField } from '../InputField';
import { Button } from '../Button';
import { Text } from '../Text';

import { debounce } from '@/utils';

interface TokenSelectionProps {
  selectedChain: string;
  tokens: AssetItem[];
  chainList?: ChainItem[];
  isLoading?: boolean;
  hideChainList?: boolean;
  value?: string;
  onSearch: (query: string) => void;
  onSelectChain: (chain: ChainItem) => void;
  onSelectToken: (apiSymbol: string) => void;
  onClearSearch?: () => void;
}

export const TokenSelection = ({
  selectedChain,
  tokens,
  chainList = DEFAULT_CHAIN_LIST,
  isLoading,
  hideChainList = false,
  onSearch,
  onSelectChain,
  onSelectToken,
  onClearSearch,
}: TokenSelectionProps) => {
  const [value, setValue] = useState('');
  const keyExtractor = ({ id }: AssetItem) => id;

  const debouncedSearch = debounce(onSearch, 500);

  const handleChangeValue = (text: string) => {
    setValue(text);
    debouncedSearch(text);
  };

  const handleClearSearch = () => {
    setValue('');
    onClearSearch?.();
  };

  const renderItem = ({
    item: { name, symbol, thumb, api_symbol },
    index,
  }: {
    item: AssetItem;
    index: number;
  }) => {
    const handlePressTokenItem = () => {
      onSelectToken(api_symbol);
    };

    return (
      <XStack
        py="$4"
        alignItems="center"
        justifyContent="space-between"
        onPress={handlePressTokenItem}
        {...(!!index && {
          borderTopWidth: '$px',
          borderTopColor: '$borderPrimary',
        })}>
        <XStack gap="$3" alignItems="center">
          <Image source={{ uri: thumb }} w="$7" h="$7" borderRadius="$full" />

          <YStack justifyContent="space-between">
            <Text size="small">{name}</Text>
            <Text size="tiny" opacity={0.8}>
              {symbol}
            </Text>
          </YStack>
        </XStack>

        <ChevronRightIcon />
      </XStack>
    );
  };

  return (
    <YStack flex={1} gap="$6">
      <InputField
        size="small"
        placeholder="Search tokens..."
        value={value}
        leftElement={<MagnifyingGlassIcon />}
        rightElement={
          onClearSearch && <CloseIcon onPress={handleClearSearch} />
        }
        onChangeText={handleChangeValue}
      />

      {!hideChainList && (
        <YStack gap="$6">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              flexGrow: 1,
              gap: '$2',
            }}>
            {chainList.map(chain => (
              <Button
                key={chain.name}
                fit={true}
                minHeight="auto"
                variant="secondary"
                width="$12"
                height="$12"
                backgroundColor="$green80"
                borderRadius="$2xl"
                padding="$2"
                onPress={() => onSelectChain(chain)}
                borderWidth={selectedChain === chain.name ? '$0.5' : '$0'}
                borderColor="$black60">
                {chain.icon}
              </Button>
            ))}
          </ScrollView>

          <Text weight="medium" opacity={0.5}>
            {selectedChain} tokens
          </Text>
        </YStack>
      )}
      {isLoading ? (
        <Spinner />
      ) : (
        <FlashList
          data={tokens}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          estimatedItemSize={40}
        />
      )}
    </YStack>
  );
};
