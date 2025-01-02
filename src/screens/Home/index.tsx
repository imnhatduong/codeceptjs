import { useMemo, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { XStack, YStack } from 'tamagui';

// Constants
import { SCREENS, TIME_RANGE } from '@/constants';
import {
  MOCK_PORTFOLIO_ASSET_DETAILS,
  MOCK_PORTFOLIO_VALUE_CHANGE,
} from '@/mocks/portfolio';

// Interfaces
import { BottomTabScreenNavigationProps } from '@/interfaces';

// Components
import {
  Button,
  InputField,
  PriceChart,
  PriceChange,
  Text,
} from '@/components';
import {
  ArrowDownWideIcon,
  MagnifyingGlassIcon,
  TokenAllIcon,
  TrendingUpIcon,
} from '@/icons';
import { PortfolioAssetList } from './PortfolioAssetList';
import { MainLayout } from '@/layouts';

// Utils
import { formatCurrency } from '@/utils';
import { useDebounce } from '@/hooks';

type HomeScreenProps = BottomTabScreenNavigationProps<typeof SCREENS.HOME>;

// TODO: Will integration to get these data
const portfolio = { assets: MOCK_PORTFOLIO_ASSET_DETAILS };
const portfolioDetails = MOCK_PORTFOLIO_ASSET_DETAILS;
const portfolioValueChange = MOCK_PORTFOLIO_VALUE_CHANGE;
const selectedChain = 0;

export const HomeScreen = ({ navigation: _navigation }: HomeScreenProps) => {
  const insets = useSafeAreaInsets();
  const [timeRange, setTimeRange] = useState(TIME_RANGE[2]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isDescending, setIsDescending] = useState(false);
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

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
  }, [debouncedSearchTerm, isDescending]);

  const portfolioPriceHistory = useMemo(() => {
    if (!portfolioValueChange) return [];

    return portfolioValueChange.historic_value_change.map(v => ({
      timestamp: v.timestamp * 1000,
      value: v.usd_value,
    }));
  }, []);

  return (
    <MainLayout
      contentContainerStyle={{ paddingBottom: 24, paddingTop: insets.top }}>
      <YStack flexShrink={0} gap="$4">
        <YStack alignItems="center" gap="$1.5">
          <Text weight="bold" size="megaLarge">
            {formatCurrency(portfolioValueChange.usd_24h_change, 'USD')}
          </Text>
          <XStack gap="$1" alignItems="center">
            <PriceChange
              changePercent={portfolioValueChange.percent_24h_change}
            />
            <Text size="small" opacity={0.8}>
              past {timeRange.unit}
            </Text>
          </XStack>
        </YStack>

        <PriceChart
          data={portfolioPriceHistory}
          timeRange={timeRange}
          onSetTimeRange={setTimeRange}
        />
      </YStack>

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
            rightElement={<TokenAllIcon />}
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
                backgroundColor="$white70">
                <ArrowDownWideIcon />
              </Button>
              <XStack h="$4" w="$px" bg="$green90" />
              <Button
                fit
                variant="secondary"
                px="$3"
                py="$1.5"
                minHeight="auto"
                backgroundColor="$white70"
                transform={[{ scaleY: isDescending ? -1 : 1 }]}
                onPress={() => setIsDescending(!isDescending)}>
                <TrendingUpIcon width="$4.5" height="$4.5" color="$white10" />
              </Button>
            </XStack>

            <Button
              fit
              variant="secondary"
              px="$3"
              py="$1.5"
              minHeight="auto"
              backgroundColor="$white70"
              textStyle={{ size: 'tiny', weight: 'medium' }}>
              Hide &lt; $0.10
            </Button>
          </XStack>

          <YStack height="auto">
            <PortfolioAssetList portfolio={filteredPortfolio} />
          </YStack>
        </YStack>
      </XStack>
    </MainLayout>
  );
};
