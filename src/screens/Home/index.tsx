import { useMemo, useState } from 'react';
import { useDebounceValue, XStack, YStack } from 'tamagui';

// Constants
import { SCREENS, TIME_RANGE } from '@/constants';
import {
  MOCK_PORTFOLIO_ASSET_DETAILS,
  MOCK_PORTFOLIO_VALUE_CHANGE,
} from '@/mocks/portfolio';

// Interfaces
import { BottomTabScreenNavigationProps } from '@/interfaces';

// Components
import { Button, InputField, PriceChart, ChainSelect } from '@/components';
import {
  ArrowDownWideIcon,
  ArrowUpWideIcon,
  LineChartIcon,
  MagnifyingGlassIcon,
  PieChartIcon,
} from '@/icons';
import { PortfolioAssetList } from './PortfolioAssetList';
import { PortfolioThresholdAmount } from './PortfolioThresholdAmount';
import { MainLayout } from '@/layouts';

// APIs
import { useDetailPortfolio, useGetWallets } from '@/apis';

// Utils
import { formatAccountWallets } from '@/utils';

type HomeScreenProps = BottomTabScreenNavigationProps<typeof SCREENS.HOME>;

// TODO: Will integration to get these data
const portfolio = { assets: MOCK_PORTFOLIO_ASSET_DETAILS };
const portfolioDetails = MOCK_PORTFOLIO_ASSET_DETAILS;
const portfolioValueChange = MOCK_PORTFOLIO_VALUE_CHANGE;

export const HomeScreen = ({ navigation }: HomeScreenProps) => {
  const [timeRange, setTimeRange] = useState(TIME_RANGE[2]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedChain, setSelectedChain] = useState<number | null>(null);
  const [isDescending, setIsDescending] = useState(true);
  const [isShowMarketValue, setIsShowMarketValue] = useState(true);
  const debouncedSearchTerm = useDebounceValue(searchTerm, 300);
  const isFocusedScreen = navigation.isFocused();

  const { data: wallets } = useGetWallets();

  const accounts = formatAccountWallets(wallets || []);

  const { data: detailPortfolio } = useDetailPortfolio({
    evmAddress: accounts.evmAddress || '',
    solanaAddress: accounts.solanaAddress || '',
    refetchInterval: 5000,
    enabled: isFocusedScreen,
  });

  const filteredPortfolio = useMemo(() => {
    const lowercasedSearchTerm = debouncedSearchTerm.toLowerCase();

    const portfolioByChain = {
      assets: portfolioDetails.filter(
        asset => Number(asset.chain_id) === selectedChain,
      ),
    };

    const portfolioToFilter = selectedChain ? portfolioByChain : portfolio;

    const filteredBySearchTerm = portfolioToFilter.assets.filter(
      asset =>
        asset.name.toLowerCase().includes(lowercasedSearchTerm) ||
        asset.symbol.toLowerCase().includes(lowercasedSearchTerm),
    );

    const filteredAssets = isDescending
      ? filteredBySearchTerm
      : filteredBySearchTerm.reverse();

    return {
      assets: filteredAssets,
    };
  }, [debouncedSearchTerm, isDescending, selectedChain]);

  const portfolioPriceHistory = useMemo(() => {
    if (!portfolioValueChange) return [];

    return portfolioValueChange.historic_value_change.map(v => ({
      timestamp: v.timestamp * 1000,
      value: v.usd_value,
    }));
  }, []);

  const handleNavigateAssetDetails = (id: string) => {
    navigation.navigate(SCREENS.ASSET_STACK, {
      screen: SCREENS.ASSET_DETAILS,
      params: {
        apiSymbol: id,
      },
    });
  };

  return (
    <MainLayout contentContainerStyle={{ paddingBottom: 24 }}>
      <PriceChart
        data={portfolioPriceHistory}
        priceChange={detailPortfolio?.[0]?.usd_24h_change ?? 0}
        priceChangePercent={detailPortfolio?.[0]?.usd_24h_change ?? 0}
        timeRange={timeRange}
        onSetTimeRange={setTimeRange}
      />

      <XStack px="$6">
        <YStack
          borderRadius="$6"
          overflow="hidden"
          borderWidth="$px"
          borderColor="$borderPrimary">
          <InputField
            size="small"
            placeholder="Search your assets"
            leftElement={<MagnifyingGlassIcon />}
            rightElement={
              <ChainSelect
                showTriggerIconOnly
                selectedChainId={selectedChain}
                onSelectedChain={setSelectedChain}
              />
            }
            frameProps={{
              borderBottomLeftRadius: '$0',
              borderBottomRightRadius: '$0',
            }}
            onChangeText={setSearchTerm}
          />

          <XStack
            px="$4"
            py="$3"
            alignItems="center"
            justifyContent="space-between">
            <XStack gap="$2" alignItems="center">
              <Button
                fit
                variant="secondary"
                px="$3"
                py="$1.5"
                minHeight="auto"
                backgroundColor="$white70"
                onPress={() => setIsDescending(!isDescending)}>
                {isDescending ? <ArrowDownWideIcon /> : <ArrowUpWideIcon />}
              </Button>
              <XStack h="$4" w="$px" bg="$green90" />
              <PortfolioThresholdAmount />
            </XStack>

            <Button
              fit
              variant="secondary"
              px="$3"
              py="$1.5"
              minHeight="auto"
              backgroundColor="$white70"
              onPress={() => setIsShowMarketValue(!isShowMarketValue)}>
              {isShowMarketValue ? <LineChartIcon /> : <PieChartIcon />}
            </Button>
          </XStack>

          <YStack height="auto">
            <PortfolioAssetList
              isShowMarketValue={isShowMarketValue}
              portfolio={filteredPortfolio}
              onPressAsset={handleNavigateAssetDetails}
            />
          </YStack>
        </YStack>
      </XStack>
    </MainLayout>
  );
};
