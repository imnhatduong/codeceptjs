import { useMemo, useState } from 'react';
import { YStack } from 'tamagui';
import { PortfolioAsset } from '@defi-app/sdk';

// Component
import { MainLayout } from '@/layouts';
import { TokenSelection } from '@/components';

// Constants
import { ChainSymbol, SCREENS, SOLANA_CHAIN_ID } from '@/constants';

// Interfaces
import { WithdrawStackScreenProps } from '@/interfaces';

// API calls
import { useAccountPortfolio, useDetailPortfolio, useGetWallets } from '@/apis';

// Utils
import { formatAccountWallets, uniqBy } from '@/utils';
import { useIsSolanaWalletEmbedded } from '@/hooks';

type WithdrawAssetSelectionProps = WithdrawStackScreenProps<
  typeof SCREENS.WITHDRAW_ASSET_SELECTION
>;

export const WithdrawAssetSelection = ({
  navigation,
}: WithdrawAssetSelectionProps) => {
  const [query, setQuery] = useState('');

  const { data: wallets } = useGetWallets();

  const accounts = formatAccountWallets(wallets || []);
  const isSolanaWalletEmbedded = useIsSolanaWalletEmbedded();

  const { data: portfolioAsset } = useAccountPortfolio({
    evmAddress: accounts.evmAddress || '',
    solanaAddress: accounts.solanaAddress || '',
  });
  const { data: portfolioAssetDetail } = useDetailPortfolio({
    evmAddress: accounts.evmAddress || '',
    solanaAddress: accounts.solanaAddress || '',
  });

  const hasExternalWallet = wallets
    ?.filter(wallet => wallet.isActive)
    ?.some(wallet => !wallet.isEmbedded);

  const hasExternalSolanWallet = wallets
    ?.filter(
      wallet => wallet.isActive && wallet.chainType === ChainSymbol.Solana,
    )
    ?.some(wallet => !wallet.isEmbedded);

  const dataTransformed = useMemo(() => {
    if (!portfolioAssetDetail) return [];

    const filteredByWallet =
      !hasExternalWallet && isSolanaWalletEmbedded
        ? portfolioAssetDetail
        : portfolioAssetDetail.filter(asset => {
            if (hasExternalSolanWallet)
              return asset.chain_id !== SOLANA_CHAIN_ID;
            else return asset.chain_id === SOLANA_CHAIN_ID;
          });

    const uniquePortfolio = uniqBy(filteredByWallet, asset => asset.id);

    if (!query) return uniquePortfolio;

    return uniquePortfolio.filter(asset =>
      asset.symbol.toLowerCase().includes(query.toLowerCase()),
    );
  }, [
    portfolioAssetDetail,
    hasExternalWallet,
    isSolanaWalletEmbedded,
    query,
    hasExternalSolanWallet,
  ]);

  const handleSelectToken = (
    _apiSymbol?: string,
    name?: string,
    id?: string,
  ) => {
    navigation.navigate(SCREENS.WITHDRAW_DESTINATION, {
      token: id || '',
    });
  };

  return (
    <MainLayout>
      <YStack flex={1} width="$full" px="$6">
        <TokenSelection
          hideChainList
          portfolioAssetDetail={portfolioAsset}
          tokens={(dataTransformed || []) as unknown as PortfolioAsset[]} // TODO: fix typescript
          onSearch={setQuery}
          onSelectToken={handleSelectToken}
        />
      </YStack>
    </MainLayout>
  );
};
