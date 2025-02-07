import { useMemo, useState } from 'react';
import { XStack, YStack } from 'tamagui';
import { PortfolioAsset } from '@defi-app/sdk';

// Component
import { TokenSelection, Text } from '@/components';

// Constants
import { SCREENS, SOLANA_CHAIN_ID } from '@/constants';

// Interfaces
import { WithdrawStackScreenProps } from '@/interfaces';

// API calls
import { useDetailPortfolio, useGetWallets } from '@/apis';

// Utils
import { formatAccountWallets, uniqBy } from '@/utils';
import { useAccount } from '@/hooks';

type WithdrawAssetSelectionProps = WithdrawStackScreenProps<
  typeof SCREENS.WITHDRAW_ASSET_SELECTION
>;

export const WithdrawAssetSelection = ({
  navigation,
}: WithdrawAssetSelectionProps) => {
  const [query, setQuery] = useState('');

  const { data: wallets } = useGetWallets();

  const accounts = formatAccountWallets(wallets || []);

  const { data: portfolioAssetDetail } = useDetailPortfolio({
    evmAddress: accounts.evmAddress || '',
    solanaAddress: accounts.solanaAddress || '',
  });

  const hasExternalWallet = wallets
    ?.filter(wallet => wallet.isActive)
    ?.some(wallet => !wallet.isEmbedded);

  const { isEoa } = useAccount();

  const dataTransformed = useMemo(() => {
    if (!portfolioAssetDetail) return [];

    const filteredByWallet =
      !hasExternalWallet && isEoa
        ? portfolioAssetDetail
        : portfolioAssetDetail.filter(asset => {
            if (isEoa) {
              return asset.chain_id !== SOLANA_CHAIN_ID;
            } else {
              return asset.chain_id === SOLANA_CHAIN_ID;
            }
          });

    const uniquePortfolio = uniqBy(filteredByWallet, asset => asset.id);

    if (!query) return uniquePortfolio;

    return uniquePortfolio.filter(asset =>
      asset.symbol.toLowerCase().includes(query.toLowerCase()),
    );
  }, [portfolioAssetDetail, hasExternalWallet, query, isEoa]);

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
    <YStack flex={1} bg="$primary" width="$full" px="$6">
      {hasExternalWallet ? (
        <XStack
          mt="$4"
          bg="$orange40"
          p="$4"
          borderRadius="$4"
          bw={1}
          borderColor="$orange30">
          <Text>
            External wallet withdraw are not supported on the mobile app. Please
            use the web app to complete your withdraw.
          </Text>
        </XStack>
      ) : (
        <TokenSelection
          hideChainList
          portfolioAssetDetail={
            (dataTransformed || []) as unknown as PortfolioAsset[]
          }
          tokens={(dataTransformed || []) as unknown as PortfolioAsset[]} // TODO: fix typescript
          onSearch={setQuery}
          onSelectToken={handleSelectToken}
        />
      )}
    </YStack>
  );
};
