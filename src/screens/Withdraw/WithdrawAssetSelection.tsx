import { useMemo, useState } from 'react';
import { YStack } from 'tamagui';

// Component
import { MainLayout } from '@/layouts';
import { TokenSelection } from '@/components';

// Constants
import { DEFAULT_CHAIN_LIST, SCREENS } from '@/constants';

// Interfaces
import { WithdrawStackScreenProps } from '@/interfaces';

// API calls
import { useAccountPortfolio, useGetWallets } from '@/apis';

// Utils
import { formatAccountWallets } from '@/utils';

type WithdrawAssetSelectionProps = WithdrawStackScreenProps<
  typeof SCREENS.WITHDRAW_ASSET_SELECTION
>;

export const WithdrawAssetSelection = ({
  navigation,
}: WithdrawAssetSelectionProps) => {
  const [query, setQuery] = useState('');

  const { data: wallets } = useGetWallets();

  const accounts = formatAccountWallets(wallets || []);

  const { data: portfolioAssetDetail } = useAccountPortfolio({
    evmAddress: accounts.evmAddress || '',
    solanaAddress: accounts.solanaAddress || '',
  });

  const dataTransformed = useMemo(
    () =>
      portfolioAssetDetail?.filter(
        asset =>
          asset.symbol
            ?.toLocaleLowerCase()
            .includes(query?.toLocaleLowerCase()) ||
          asset.name?.toLocaleLowerCase().includes(query?.toLocaleLowerCase()),
      ),
    [portfolioAssetDetail, query],
  );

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
          portfolioAssetDetail={portfolioAssetDetail}
          tokens={dataTransformed || []}
          onSearch={setQuery}
          onSelectToken={handleSelectToken}
        />
      </YStack>
    </MainLayout>
  );
};
