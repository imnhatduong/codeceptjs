import { useMemo, useState } from 'react';
import { Image, ScrollView, Spinner, XStack, YStack } from 'tamagui';
import { FlashList } from '@shopify/flash-list';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

// Constants
import { DEFAULT_CHAIN_LIST } from '@/constants';

// Components
import { InputField } from '../InputField';
import { Button } from '../Button';
import { Text } from '../Text';

// Icons
import { ChevronRight, Search, X } from '@tamagui/lucide-icons';

// Interfaces
import { AssetItem, ChainItem } from '@/interfaces';
import { PortfolioAsset } from '@defi-app/sdk/defi-app-sdk-types';

// Utils
import { debounce, formatQuantity, formatUsdShort } from '@/utils';
import { colors } from '@/themes/colors';

interface TokenSelectionProps {
  isLoading?: boolean;
  hideChainList?: boolean;
  hideSelectedChain?: boolean;
  value?: string;
  chainList?: ChainItem[];
  portfolioAssetDetail?: PortfolioAsset[];
  selectedChain?: string;
  tokens: AssetItem[] | PortfolioAsset[];
  onSearch: (query: string) => void;
  onSelectChain?: (chain: ChainItem) => void;
  onSelectToken: (symbol?: string, name?: string, id?: string) => void;
  onClearSearch?: () => void;
}

export const TokenSelection = ({
  portfolioAssetDetail,
  selectedChain,
  tokens,
  chainList = DEFAULT_CHAIN_LIST,
  isLoading,
  hideChainList = false,
  hideSelectedChain = false,
  onSearch,
  onSelectChain,
  onSelectToken,
  onClearSearch,
}: TokenSelectionProps) => {
  const [value, setValue] = useState('');
  const keyExtractor = ({ id }: AssetItem | PortfolioAsset) => id;

  const debouncedSearch = debounce(onSearch, 500);

  const handleChangeValue = (text: string) => {
    setValue(text);
    debouncedSearch(text);
  };

  const handleClearSearch = () => {
    setValue('');
    onClearSearch?.();
  };

  const tokensWithAmountsAndSorted = useMemo(() => {
    if (!portfolioAssetDetail) return tokens;

    // Get portfolio assets first
    const portfolioTokens = portfolioAssetDetail.map(asset => ({
      ...asset,
      amount: asset.amount,
      usd_amount: asset.usd_amount,
    }));

    // Filter tokens to exclude ones that exist in portfolio
    const remainingTokens = tokens.filter(
      token =>
        !portfolioAssetDetail.some(asset => asset.symbol === token.symbol),
    );

    // Combine arrays with portfolio first, sorted by USD amount
    return [...portfolioTokens, ...remainingTokens].sort(
      (a, b) => (b.usd_amount ?? 0) - (a.usd_amount ?? 0),
    );
  }, [portfolioAssetDetail, tokens]);

  const renderItem = ({
    item: { name, symbol, thumb, amount, usd_amount, id },
    index,
  }: {
    item: AssetItem | PortfolioAsset;
    index: number;
  }) => {
    const displayTotalHolding = portfolioAssetDetail && usd_amount && amount;
    const handlePressTokenItem = () => {
      onSelectToken(id, name, id);
    };

    return (
      <XStack
        testID={`token-item-${index}`}
        py="$4"
        alignItems="center"
        justifyContent="space-between"
        pressStyle={{
          bg: '$green50',
        }}
        onPress={handlePressTokenItem}
        {...(!!index && {
          borderTopWidth: '$px',
          borderTopColor: '$borderPrimary',
        })}>
        <XStack flex={1} gap="$3" alignItems="center">
          <Image source={{ uri: thumb }} w="$7" h="$7" borderRadius="$full" />
          <YStack flex={1} justifyContent="space-between">
            <Text size="small" numberOfLines={1} ellipsizeMode="tail">
              {name}
            </Text>
            <Text size="tiny" opacity={0.8}>
              {symbol}
            </Text>
          </YStack>
        </XStack>
        <XStack gap="$3" alignItems="center">
          {!!displayTotalHolding && (
            <YStack alignItems="flex-end">
              <Text size="small">{formatQuantity(amount)}</Text>
              <Text size="tiny" opacity={0.8}>
                {formatUsdShort(usd_amount)}
              </Text>
            </YStack>
          )}
          <ChevronRight size={18} color={colors.black30} />
        </XStack>
      </XStack>
    );
  };

  return (
    <YStack flex={1} gap="$6">
      <InputField
        testID="search-tokens-input"
        size="small"
        placeholder="Search tokens..."
        value={value}
        leftElement={<Search />}
        rightElement={
          onClearSearch && (
            <X testID="clear-search" size={24} onPress={handleClearSearch} />
          )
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
                backgroundColor={
                  selectedChain === chain.name ? '#FFFFFF26' : '$green80'
                }
                borderRadius="$2xl"
                padding="$2"
                borderWidth={selectedChain === chain.name ? '$px' : '$0'}
                borderColor="$borderPrimary"
                onPress={() => onSelectChain?.(chain)}>
                {chain.icon}
              </Button>
            ))}
          </ScrollView>

          {!hideSelectedChain && (
            <Text weight="medium" opacity={0.5}>
              {selectedChain} tokens
            </Text>
          )}
        </YStack>
      )}
      {isLoading ? (
        <Spinner />
      ) : (
        <FlashList
          testID="token-list"
          data={tokensWithAmountsAndSorted}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          renderScrollComponent={KeyboardAwareScrollView}
          estimatedItemSize={40}
        />
      )}
    </YStack>
  );
};
