import { useMemo, useState } from 'react';

// Component
import { MainLayout } from '@/layouts';
import { TokenSelection } from '@/components';

// Constants
import { DEFAULT_CHAIN_LIST, SCREENS } from '@/constants';

// Interfaces
import { WithdrawStackScreenProps } from '@/interfaces';

// API calls
import {
  useAccountPortfolio,
  useGetWallets,
  useSearchAssetTokens,
} from '@/apis';

// Utils
import { formatAccountWallets, sortByPopularAssetIds } from '@/utils';
import { YStack } from 'tamagui';

type WithdrawAssetSelectionProps = WithdrawStackScreenProps<
  typeof SCREENS.WITHDRAW_ASSET_SELECTION
>;

export const WithdrawAssetSelection = ({
  navigation,
}: WithdrawAssetSelectionProps) => {
  const [selectedChain, setSelectedChain] = useState(DEFAULT_CHAIN_LIST[0]);
  const [query, setQuery] = useState('');

  const { data: wallets } = useGetWallets();

  const accounts = formatAccountWallets(wallets || []);

  const { data: portfolioAssetDetail } = useAccountPortfolio({
    evmAddress: accounts.evmAddress || '',
    solanaAddress: accounts.solanaAddress || '',
  });
  const { data = [], isPending } = useSearchAssetTokens(
    query || '',
    selectedChain?.chainId?.toString() || '',
  );

  const dataTransformed = useMemo(() => sortByPopularAssetIds(data), [data]);

  const handleSelectToken = (apiSymbol: string) => {
    navigation.navigate(SCREENS.WITHDRAW_DESTINATION, {
      apiSymbol,
      chainId: selectedChain.chainId,
    });
  };

  return (
    <MainLayout>
      <YStack flex={1} width="$full" px="$6">
        <TokenSelection
          hideSelectedChain
          portfolioAssetDetail={portfolioAssetDetail}
          selectedChain={selectedChain.name}
          tokens={dataTransformed}
          onSearch={setQuery}
          isLoading={isPending}
          onSelectChain={setSelectedChain}
          onSelectToken={handleSelectToken}
        />
      </YStack>
    </MainLayout>
  );
};
