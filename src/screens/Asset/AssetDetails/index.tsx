import { useMemo } from 'react';
import { XStack, YStack, Image, Spinner } from 'tamagui';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SCREENS } from '@/constants';
import { AssetStackScreenProps } from '@/interfaces';

import { colors } from '@/themes/colors';

import { MainLayout } from '@/layouts';
import { PriceChart, Tabs, Text } from '@/components';
import { AssetDetailBottomAction } from './AssetDetailBottomAction';
import { AssetDetailHistory } from './AssetDetailHistory';
import { AssetDetailOverview } from './AssetDetailOverview';

import { useTokenDetails } from '@/apis';

type AssetDetailsScreenProps = AssetStackScreenProps<
  typeof SCREENS.ASSET_DETAILS
>;

export const AssetDetailsScreen = (props: AssetDetailsScreenProps) => {
  const {
    navigation,
    route: { params },
  } = props;
  const insets = useSafeAreaInsets();

  const { data: assetDetail, isLoading } = useTokenDetails(params.apiSymbol);

  const marketData = useMemo(
    () =>
      assetDetail?.marketData.priceSparkLineWeek.price.map((price, index) => ({
        timestamp:
          (Date.now() -
            (assetDetail.marketData.priceSparkLineWeek.price.length - index) *
              60 *
              60 *
              1_000) *
          1000,
        value: price,
      })) ?? [],
    [assetDetail?.marketData.priceSparkLineWeek.price],
  );

  const TAB_ITEMS = [
    {
      label: 'Overview',
      value: 'overview',
      content: <AssetDetailOverview assetId={params.apiSymbol} />,
    },
    {
      label: 'History',
      value: 'history',
      content: <AssetDetailHistory assetId={params.apiSymbol} />,
    },
  ];

  const handleNavigateDeposit = () => {
    navigation.navigate(SCREENS.DEPOSIT_STACK, {
      screen: SCREENS.DEPOSIT_TOKEN_WALLET_CONNECT,
      params: {
        apiSymbol: params.apiSymbol,
        chainId: null,
      },
    });
  };

  const handleNavigateSwap = () => {
    navigation.navigate(SCREENS.SWAP_STACK, {
      screen: SCREENS.SWAP_TOKEN,
      params: {
        outputToken: params.apiSymbol,
      },
    });
  };

  const handleNavigateWithdraw = () => {
    navigation.navigate(SCREENS.WITHDRAW_STACK, {
      screen: SCREENS.WITHDRAW_DESTINATION,
      params: {
        token: params.apiSymbol,
      },
    });
  };

  return isLoading ? (
    <MainLayout>
      <Spinner />
    </MainLayout>
  ) : (
    <MainLayout
      stickyFooter={
        <AssetDetailBottomAction
          onPressDeposit={handleNavigateDeposit}
          onPressSwap={handleNavigateSwap}
          onPressWithdraw={handleNavigateWithdraw}
        />
      }
      contentContainerStyle={{
        paddingBottom: 104 + insets.bottom,
      }}>
      <XStack alignItems="center" gap="$1" pb="$1.5">
        <Image
          src={assetDetail?.image.small}
          w="$4.5"
          h="$4.5"
          borderRadius="$full"
        />
        <Text weight="medium">{assetDetail?.name}</Text>
        <Text weight="medium" opacity={0.8}>
          {assetDetail?.symbol.toUpperCase()}
        </Text>
      </XStack>
      <PriceChart
        color={colors.blue10}
        data={marketData}
        priceChange={assetDetail?.marketData.currentPriceUsd || 0}
        priceChangePercent={(assetDetail?.marketData.priceChange24h || 0) / 100}
      />

      <YStack w="$full" px="$6">
        <Tabs items={TAB_ITEMS} />
      </YStack>
    </MainLayout>
  );
};
