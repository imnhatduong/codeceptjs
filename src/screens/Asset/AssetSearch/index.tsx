import { useState } from 'react';
import { ScrollView, Spinner, useDebounceValue, YStack } from 'tamagui';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FlashList } from '@shopify/flash-list';

import { useSearchAssetTokens } from '@/apis';
import {
  ASSET_CATEGORIES,
  CHAINS_ALL,
  HEADER_HEIGHT,
  SCREENS,
  STATUS_BAR_SPACE,
} from '@/constants';
import { AssetItem, AssetStackScreenProps } from '@/interfaces';
import { SCREEN_HEIGHT } from '@/utils';

import { ChainSelect, InputField, Text, Button } from '@/components';
import { MainLayout } from '@/layouts';
import { MagnifyingGlassIcon } from '@/icons';
import { TokenItem } from './TokenItem';

const filterDataByCategory = (data: AssetItem[], category: string) => {
  if (!data) return [];

  if (category === 'Top Gainers') {
    return [...data].sort(
      (a, b) => (b.usd_24h_change ?? 0) - (a.usd_24h_change ?? 0),
    );
  }

  if (category === 'Top Losers') {
    return [...data].sort(
      (a, b) => (a.usd_24h_change ?? 0) - (b.usd_24h_change ?? 0),
    );
  }

  return data;
};

type AssetSearchScreenProps = AssetStackScreenProps<
  typeof SCREENS.ASSET_SEARCH
>;

export const AssetSearchScreen = ({ navigation }: AssetSearchScreenProps) => {
  const insets = useSafeAreaInsets();
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedChain, setSelectedChain] = useState<number | null>(null);
  const [category, setCategory] = useState(ASSET_CATEGORIES[0].value);

  const debouncedSearchTerm = useDebounceValue(searchTerm, 300);

  const { data: tokens = [], isFetching } = useSearchAssetTokens(
    debouncedSearchTerm,
    selectedChain === null ? '' : selectedChain.toString(),
  );

  const renderContent = () => {
    switch (true) {
      case isFetching:
        return <Spinner />;

      case !tokens.length:
        return (
          <Text w="$full" textAlign="center" size="small" opacity={0.8}>
            No results
          </Text>
        );

      default:
        return (
          <FlashList
            data={filterDataByCategory(tokens, category)}
            keyExtractor={item => item.id}
            renderItem={({
              item: {
                name,
                symbol,
                thumb,
                price,
                usd_24h_change: usd24hChange,
                api_symbol: apiSymbol,
              },
            }) => (
              <TokenItem
                name={name}
                symbol={symbol}
                thumb={thumb}
                price={price}
                usd24hChange={usd24hChange}
                onPress={() => {
                  navigation.navigate(SCREENS.ASSET_DETAILS, { apiSymbol });
                }}
              />
            )}
            estimatedItemSize={40}
          />
        );
    }
  };

  return (
    <MainLayout
      contentContainerStyle={{
        height: SCREEN_HEIGHT - HEADER_HEIGHT - insets.top - STATUS_BAR_SPACE,
      }}>
      <YStack flex={1} w="$full" px="$6" gap="$4">
        <InputField
          size="small"
          placeholder="Search tokens..."
          leftElement={<MagnifyingGlassIcon />}
          rightElement={
            <ChainSelect
              showTriggerIconOnly
              supportedChains={CHAINS_ALL}
              selectedChainId={selectedChain}
              onSelectedChain={setSelectedChain}
            />
          }
          onChangeText={setSearchTerm}
        />

        <ScrollView
          bounces={false}
          horizontal
          showsHorizontalScrollIndicator={false}
          flexGrow={0}
          contentContainerStyle={{ gap: '$2' }}>
          {ASSET_CATEGORIES.map(({ label, value }) => (
            <Button
              key={label}
              fit
              minHeight="auto"
              px="$4"
              py="$1.5"
              variant="secondary"
              backgroundColor={category === value ? '#FFFFFF26' : '$white70'}
              textStyle={{ size: 'small' }}
              onPress={() => setCategory(value)}>
              {label}
            </Button>
          ))}
        </ScrollView>

        <YStack flex={1} w="$full">
          {renderContent()}
        </YStack>
      </YStack>
    </MainLayout>
  );
};
