import { useEffect, useState } from 'react';
import { Image, XStack, YStack } from 'tamagui';

// Components
import { MainLayout } from '@/layouts';
import { DepositQR, Text } from '@/components';

// Constants
import { SCREENS } from '@/constants';
import {
  AssetDetail,
  DepositStackScreenProps,
  PortfolioAsset,
} from '@/interfaces';

// APIs
import { useTokenDetails, useAccountPortfolio, useGetWallets } from '@/apis';
import { useDynamic } from '@/services/dynamic/client';

// Utils
import { formatAccountWallets } from '@/utils';

type DepositTokenConnectWalletProps = DepositStackScreenProps<
  typeof SCREENS.DEPOSIT_TOKEN_WALLET_CONNECT
>;

export const DepositTokenConnectWalletScreen = ({
  navigation,
  route: {
    params: { apiSymbol, chainId },
  },
}: DepositTokenConnectWalletProps) => {
  const [initialAssets, setInitialAssets] = useState<PortfolioAsset[] | null>(
    null,
  );

  const { data: wallets } = useGetWallets();

  const accountWallets = formatAccountWallets(wallets || []);

  const { data = {} as AssetDetail } = useTokenDetails(apiSymbol);

  const { data: portfolio } = useAccountPortfolio({
    evmAddress: accountWallets.evmAddress || '',
    solanaAddress: accountWallets.solanaAddress || '',
    refetchInterval: 5000,
  });

  // This useEffect is used to check if the balance has changed and navigate to the success screen
  // TODO: Verify this flow
  useEffect(() => {
    if (!portfolio) return;
    if (initialAssets) {
      if (!apiSymbol) return;

      const initialBalance =
        initialAssets?.find(a => a.id === apiSymbol)?.amount || '0';
      const asset = portfolio?.find(a => a.id === apiSymbol);

      const currentBalance = asset?.amount || '0';

      const amountDifference =
        parseFloat(currentBalance) - parseFloat(initialBalance);

      if (asset && initialBalance !== currentBalance) {
        navigation.replace(SCREENS.DEPOSIT_TOKEN_SUCCESS, {
          token: asset.symbol,
          amount: amountDifference.toString(),
        });
      }
    } else {
      setInitialAssets(portfolio);
    }
  }, [apiSymbol, portfolio, initialAssets]);

  return (
    <MainLayout>
      <YStack w="$full" flex={1} flexBasis={0} px="$6" gap="$4">
        <YStack gap="$2">
          <XStack alignItems="center" gap="$1">
            <Text size="extraLarge" weight="bold">
              Deposit your
            </Text>
            <Image src={data?.image?.small} w="$5" h="$5" />
            <Text size="extraLarge" weight="bold">
              {data?.symbol?.toUpperCase()}
            </Text>
          </XStack>
          <Text size="small" opacity={0.8}>
            Use a QR code/wallet address to deposit{' '}
            {data?.symbol?.toUpperCase()}
          </Text>
        </YStack>

        <DepositQR
          addresses={data?.addresses}
          selectedToken={data?.symbol}
          depositAddresses={wallets || []}
          defaultChainId={chainId}
        />
      </YStack>
    </MainLayout>
  );
};
