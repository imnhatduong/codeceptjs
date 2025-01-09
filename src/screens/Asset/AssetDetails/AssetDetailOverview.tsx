import { useMemo } from 'react';
import { XStack, YStack } from 'tamagui';

import { Link, PriceChange, Text } from '@/components';
import { HoldingsIcon, PNLIcon, PercentIcon, PurchaseIcon } from '@/icons';

import {
  useAccountPortfolio,
  useGetTransaction,
  useGetWallets,
  useTokenDetails,
} from '@/apis';
import { PortfolioAsset } from '@/interfaces';
import {
  formatAccountWallets,
  formatNumberShort,
  formatPercent,
  formatQuantity,
  formatTwitter,
  formatUrl,
  formatUsdShort,
} from '@/utils';

interface AssetDetailOverviewProps {
  assetId: string;
}

export const AssetDetailOverview = ({ assetId }: AssetDetailOverviewProps) => {
  const { data: assetDetail, isLoading: isLoadingToken } =
    useTokenDetails(assetId);
  const { data: wallets } = useGetWallets();

  const accounts = formatAccountWallets(wallets || []);

  const { data: portfolioAssetDetail, isLoading: isLoadingPortfolio } =
    useAccountPortfolio({
      evmAddress: accounts.evmAddress || '',
      solanaAddress: accounts.solanaAddress || '',
    });
  const { data: transactions = [], isFetching: isLoadingTransactions } =
    useGetTransaction({});

  const isLoading =
    isLoadingToken || isLoadingPortfolio || isLoadingTransactions;

  const avgPurchasePrice = useMemo(() => {
    const buyTransactions = transactions.filter(
      asset => asset.destinationAsset?.id === assetId && asset.type === 'SWAP',
    );

    const totalPurchaseAmount = buyTransactions.reduce(
      (acc, curr) =>
        acc +
        (curr.destinationAsset?.usdValue || 0) / curr.destinationAsset?.amount,
      0,
    );

    const averagePrice = totalPurchaseAmount / buyTransactions.length;

    return Number.isNaN(averagePrice) ? 0 : averagePrice;
  }, [assetId, transactions]);

  const portfolioStats = useMemo(() => {
    if (!portfolioAssetDetail || !assetDetail) return [];

    const portfolioDict = portfolioAssetDetail.reduce(
      (acc, curr) => {
        if (acc[curr.id]) {
          acc[curr.id].usd_amount += curr.usd_amount;
          acc[curr.id].amount += curr.amount;
        } else {
          acc[curr.id] = curr;
        }
        return acc;
      },
      {} as Record<string, PortfolioAsset>,
    );

    if (!portfolioDict[assetId]) return [];

    const totalPortfolioUsdAmount = portfolioAssetDetail.reduce(
      (acc, current) => {
        return acc + current.usd_amount;
      },
      0,
    );

    return [
      {
        label: 'Total holdings',
        icon: <HoldingsIcon />,
        value: (
          <XStack gap="$1">
            <Text size="small" opacity={0.8}>
              {formatQuantity(portfolioDict[assetId].amount)}{' '}
              {assetDetail.symbol.toUpperCase()}
            </Text>
            <Text size="small" opacity={0.5}>
              ({formatUsdShort(portfolioDict[assetId].usd_amount)})
            </Text>
          </XStack>
        ),
      },
      {
        label: 'Avg. purchase price',
        icon: <PurchaseIcon />,
        value: (
          <Text size="small" opacity={0.8}>
            {formatUsdShort(avgPurchasePrice)}
          </Text>
        ),
      },
      {
        label: 'Share of portfolio',
        icon: <PercentIcon />,
        value: (
          <Text size="small" opacity={0.8}>
            {formatPercent(
              portfolioDict[assetId].usd_amount / totalPortfolioUsdAmount || 0,
            )}
          </Text>
        ),
      },
      ...(portfolioDict[assetId].pnl
        ? [
            {
              label: 'PNL',
              icon: <PNLIcon />,
              value: (
                <XStack gap="$1">
                  <Text size="small" variant="success">
                    {formatUsdShort(portfolioDict[assetId].pnl.totalPnlUsd)}
                  </Text>
                  <Text size="small" opacity={0.5}>
                    (
                    {formatPercent(
                      portfolioDict[assetId].pnl.totalPnlPercentage,
                    )}
                    )
                  </Text>
                </XStack>
              ),
            },
          ]
        : []),
    ];
  }, [assetDetail, assetId, avgPurchasePrice, portfolioAssetDetail]);

  const marketStats = useMemo(
    () => [
      {
        label: 'Market Cap',
        value: assetDetail?.marketData.marketCapUsd ? (
          <XStack gap="$1">
            <Text size="small" opacity={0.8}>
              {formatUsdShort(assetDetail.marketData.marketCapUsd)}
            </Text>
            <PriceChange
              changePercent={assetDetail.marketData.priceChange24h}
              size="tiny"
            />
          </XStack>
        ) : (
          <Text size="small">--</Text>
        ),
      },
      {
        label: 'All-time High',
        value: assetDetail?.marketData.allTimeHighUsd ? (
          <Text size="small" opacity={0.8}>
            {formatUsdShort(assetDetail.marketData.allTimeHighUsd)}
          </Text>
        ) : (
          <Text size="small">--</Text>
        ),
      },
      {
        label: 'Volume (24h)',
        value: assetDetail?.marketData.totalVolumeUsd ? (
          <XStack gap="$1">
            <Text size="small" opacity={0.8}>
              {formatUsdShort(assetDetail.marketData.totalVolumeUsd)}
            </Text>
            <PriceChange
              changePercent={assetDetail.marketData.priceChange24h}
              size="tiny"
            />
          </XStack>
        ) : (
          <Text size="small">--</Text>
        ),
      },
      {
        label: 'Circulating supply',
        value: assetDetail?.marketData.circulatingSupply ? (
          <Text size="small" opacity={0.8}>
            {formatNumberShort(assetDetail.marketData.circulatingSupply)}{' '}
            {assetDetail.symbol.toUpperCase()}
          </Text>
        ) : (
          <Text size="small">--</Text>
        ),
      },
    ],
    [
      assetDetail?.marketData.allTimeHighUsd,
      assetDetail?.marketData.circulatingSupply,
      assetDetail?.marketData.marketCapUsd,
      assetDetail?.marketData.priceChange24h,
      assetDetail?.marketData.totalVolumeUsd,
      assetDetail?.symbol,
    ],
  );

  const socialInfo = useMemo(
    () => [
      {
        label: 'Social Media',
        value: assetDetail?.links.twitter
          ? formatTwitter(assetDetail.links.twitter)
          : '--',
        href: assetDetail?.links.twitter,
      },
      {
        label: 'Website',
        value: assetDetail?.links.website[0]
          ? formatUrl(assetDetail?.links.website[0])
          : '--',
        href: assetDetail?.links.website[0],
      },
    ],
    [assetDetail?.links.twitter, assetDetail?.links.website],
  );

  return isLoading ? null : (
    <YStack gap="$6">
      {portfolioStats.length > 0 && (
        <YStack bg="$white70" borderRadius="$5">
          {portfolioStats.map(({ label, icon, value }, index) => (
            <XStack
              key={label}
              gap="$3"
              p="$4"
              alignItems="center"
              {...(!!index && {
                borderTopWidth: '$px',
                borderTopColor: '$borderPrimary',
              })}>
              {icon}
              <YStack gap="$1">
                <Text weight="medium" size="small">
                  {label}
                </Text>
                {value}
              </YStack>
            </XStack>
          ))}
        </YStack>
      )}

      <YStack bg="$white70" borderRadius="$5" p="$4" gap="$4">
        {marketStats.map(({ label, value }) => (
          <XStack key={label} justifyContent="space-between">
            <Text weight="medium" size="small">
              {label}
            </Text>
            {value}
          </XStack>
        ))}
      </YStack>

      <YStack bg="$white70" borderRadius="$5" p="$4" gap="$4">
        {socialInfo.map(({ label, value, href }) => (
          <XStack key={label} justifyContent="space-between">
            <Text weight="medium" size="small">
              {label}
            </Text>
            <Link href={href} size="small" opacity={0.8}>
              {value}
            </Link>
          </XStack>
        ))}
      </YStack>
    </YStack>
  );
};
