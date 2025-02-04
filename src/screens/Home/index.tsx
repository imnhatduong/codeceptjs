import { useCallback, useMemo, useState } from 'react';
import { Spinner, useDebounceValue, XStack, YStack } from 'tamagui';
import { useFocusEffect } from '@react-navigation/native';

// Constants
import { CHAINS_ALL, SCREENS } from '@/constants';

// Interfaces
import { BottomTabScreenNavigationProps } from '@/interfaces';

// Components
import { Button, InputField, PriceChart, ChainSelect } from '@/components';
import {
  Search,
  ArrowDownWideNarrow,
  ArrowUpWideNarrow,
  ChartLine,
  ChartPie,
} from '@tamagui/lucide-icons';
import { PortfolioAssetList } from './PortfolioAssetList';
import { PortfolioThresholdAmount } from './PortfolioThresholdAmount';
import { MainLayout } from '@/layouts';

// APIs
import {
  useAccountPortfolio,
  useDetailPortfolio,
  useGetDefiWallets,
  useGetUserDefiProfile,
  useGetWallets,
  useValueChangePortfolio,
} from '@/apis';

// Utils
import { formatAccountWallets } from '@/utils';
import { useAuth } from '@/hooks';

type HomeScreenProps = BottomTabScreenNavigationProps<typeof SCREENS.HOME>;

export const HomeScreen = ({ navigation }: HomeScreenProps) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedChain, setSelectedChain] = useState<number | null>(null);
  const [isDescending, setIsDescending] = useState(true);
  const [isShowMarketValue, setIsShowMarketValue] = useState(true);
  const debouncedSearchTerm = useDebounceValue(searchTerm, 300);
  const isFocused = navigation.isFocused();

  const { getAccount } = useAuth();
  const { data: defiWallets } = useGetDefiWallets();

  const handleGetAccount = async () => {
    if (defiWallets) {
      getAccount(defiWallets);
    }
  };

  useFocusEffect(
    useCallback(() => {
      handleGetAccount();
    }, [defiWallets]),
  );

  const { data: wallets } = useGetWallets();

  const accounts = formatAccountWallets(wallets || []);

  const { data: portfolio = [], isLoading: isLoadingPortfolio } =
    useAccountPortfolio({
      evmAddress: accounts.evmAddress || '',
      solanaAddress: accounts.solanaAddress || '',
      refetchInterval: 5000,
      enabled: isFocused,
    });
  const { data: portfolioDetails = [], isLoading: isLoadingDetailPortfolio } =
    useDetailPortfolio({
      evmAddress: accounts.evmAddress || '',
      solanaAddress: accounts.solanaAddress || '',
      refetchInterval: 5000,
      enabled: isFocused,
    });
  const {
    data: portfolioValueChange = [],
    isLoading: isLoadingChartPortfolio,
  } = useValueChangePortfolio({
    evmAddress: accounts.evmAddress || '',
    solanaAddress: accounts.solanaAddress || '',
    refetchInterval: 5000,
    enabled: isFocused,
  });
  const { data: user, isLoading: isLoadingUserDefiProfile } =
    useGetUserDefiProfile();

  const isLoading =
    isLoadingPortfolio ||
    isLoadingDetailPortfolio ||
    isLoadingChartPortfolio ||
    isLoadingUserDefiProfile ||
    !isFocused;

  const usd24hChange =
    (portfolioValueChange.at(-1) ?? { usd_value: 0 })!.usd_value -
    (portfolioValueChange[0] ?? { usd_value: 0 }).usd_value;

  const percent24hChange = isNaN(
    usd24hChange / (portfolioValueChange[0]?.usd_value ?? 0),
  )
    ? 0
    : usd24hChange / (portfolioValueChange[0]?.usd_value ?? 0);

  const portfolioValue = useMemo(
    () =>
      portfolio.reduce((acc, current) => {
        return acc + current.usd_amount;
      }, 0),
    [portfolio],
  );

  const filteredPortfolio = useMemo(() => {
    const lowercasedSearchTerm = debouncedSearchTerm.toLowerCase();

    if (!portfolio) return { assets: [] };

    const portfolioByChain = {
      assets: portfolioDetails.filter(
        asset => Number(asset.chain_id) === selectedChain,
      ),
    };

    const portfolioToFilter = selectedChain
      ? portfolioByChain
      : { assets: portfolio };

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
  }, [
    debouncedSearchTerm,
    isDescending,
    portfolio,
    portfolioDetails,
    selectedChain,
  ]);

  const portfolioPriceHistory = useMemo(() => {
    if (!portfolioValueChange) return [];

    return portfolioValueChange.map(v => ({
      timestamp: v.timestamp * 1000_000,
      value: v.usd_value,
    }));
  }, [portfolioValueChange]);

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
      {isLoading ? (
        <Spinner />
      ) : (
        <>
          {/* Adding time range and set time range function to display time range on chart */}
          <PriceChart
            data={portfolioPriceHistory}
            priceChange={portfolioValue}
            priceChangePercent={percent24hChange}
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
                leftElement={<Search />}
                rightElement={
                  <ChainSelect
                    showTriggerIconOnly
                    supportedChains={CHAINS_ALL}
                    selectedChainId={selectedChain}
                    onSelectedChain={setSelectedChain}
                  />
                }
                frameProps={{
                  borderBottomLeftRadius: '$0',
                  borderBottomRightRadius: '$0',
                  borderWidth: '$0',
                  borderBottomWidth: '$px',
                }}
                onChangeText={setSearchTerm}
              />

              <XStack
                px="$4"
                py="$3"
                alignItems="center"
                justifyContent="space-between"
                backgroundColor="$green60">
                <XStack gap="$2" alignItems="center">
                  <Button
                    fit
                    variant="secondary"
                    px="$3"
                    py="$1.5"
                    minHeight="auto"
                    backgroundColor="$white70"
                    onPress={() => setIsDescending(!isDescending)}>
                    {isDescending ? (
                      <ArrowDownWideNarrow size={18} />
                    ) : (
                      <ArrowUpWideNarrow size={18} />
                    )}
                  </Button>
                  <XStack h="$4" w="$px" bg="$green90" />
                  <PortfolioThresholdAmount
                    threshold={user?.dustThreshold ?? 1}
                  />
                </XStack>

                <Button
                  fit
                  variant="secondary"
                  px="$3"
                  py="$1.5"
                  minHeight="auto"
                  backgroundColor="$white70"
                  onPress={() => setIsShowMarketValue(!isShowMarketValue)}>
                  {isShowMarketValue ? (
                    <ChartLine size={18} />
                  ) : (
                    <ChartPie size={18} />
                  )}
                </Button>
              </XStack>

              <YStack backgroundColor="$green60" height="auto">
                <PortfolioAssetList
                  isShowMarketValue={isShowMarketValue}
                  portfolio={filteredPortfolio}
                  onPressAsset={handleNavigateAssetDetails}
                />
              </YStack>
            </YStack>
          </XStack>
        </>
      )}
    </MainLayout>
  );
};
