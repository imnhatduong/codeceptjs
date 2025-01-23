import { Separator, XStack, YStack } from 'tamagui';
import { setStringAsync } from 'expo-clipboard';
import { useMemo, useState } from 'react';

// Constants
import { ChainSymbol, QUERY_KEY } from '@/constants';

// Components
import { WalletsSelect, Text } from '@/components';
import { MainLayout } from '@/layouts';

// Icons
import {
  EthereumIcon,
  Logo,
  LogoBackground,
  TokenArbitrumOneIcon,
  TokenBNBSmartChainIcon,
  TokenBaseIcon,
  TokenEthereumIcon,
  TokenSolanaIcon,
} from '@/icons';
import { Copy } from '@tamagui/lucide-icons';

// Apis
import { useActivateWallet, useGetWallets } from '@/apis';

// Utils
import {
  formatAccountWallets,
  truncateCode,
  formatDynamicCredentialsToWallets,
} from '@/utils';

// Services
import { useDynamic } from '@/services';
import { queryClient } from '@/configs';

export const WalletsScreen = () => {
  const { data: wallets } = useGetWallets();
  const { mutateAsync: activateWallet } = useActivateWallet();
  const { auth } = useDynamic();

  const dynamicWallets = auth?.authenticatedUser?.verifiedCredentials
    ? formatDynamicCredentialsToWallets(
        auth?.authenticatedUser?.verifiedCredentials,
      )
    : null;

  const activeWallets = useMemo(
    () => formatAccountWallets(wallets || []),
    [wallets],
  );

  const evmEmbeddedWallet = wallets
    ?.filter(wallet => wallet.chainType === ChainSymbol.EVM)
    .find(wallet => wallet.isEmbedded);

  const solanaEmbeddedWallet = wallets
    ?.filter(wallet => wallet.chainType === ChainSymbol.Solana)
    .find(wallet => wallet.isEmbedded);

  const evmActiveWalletAddress = activeWallets?.evmAddress;

  const solanaActiveWalletAddress = activeWallets?.solanaAddress;

  const defaultEvmActiveWallets = useMemo(
    () => ({
      value: evmActiveWalletAddress || '',
      icon: activeWallets?.isEvmEmbedded ? (
        <Logo width="$4.5" height="$4.5" />
      ) : (
        <XStack />
      ),
    }),
    [activeWallets],
  );

  const defaultSolanaActiveWallets = {
    value: solanaActiveWalletAddress || '',
    icon: activeWallets?.isSolanaEmbedded ? (
      <Logo width="$4.5" height="$4.5" />
    ) : (
      <XStack />
    ),
  };

  const [selectedActiveEvmWallet, setSelectedActiveEvmWallet] = useState(
    defaultEvmActiveWallets,
  );
  const [selectedActiveSolanaWallet, setSelectedActiveSolanaWallet] = useState(
    defaultSolanaActiveWallets,
  );

  const evmWalletsList =
    wallets
      ?.filter(
        wallet =>
          wallet.chainType === ChainSymbol.EVM &&
          dynamicWallets?.some(
            dynamicWallet =>
              dynamicWallet?.address === wallet.publicAddress ||
              dynamicWallet?.address === wallet.eoaSignerAddress,
          ),
      )
      ?.map(wallet => ({
        icon: wallet.isEmbedded ? <Logo width="$6" height="6$" /> : <XStack />,
        value: wallet.isEmbedded
          ? wallet.publicAddress
          : wallet.eoaSignerAddress || '',
      })) || [];

  const solanaWalletsList =
    wallets
      ?.filter(
        wallet =>
          wallet.chainType === ChainSymbol.Solana &&
          dynamicWallets?.some(
            dynamicWallet =>
              dynamicWallet?.address === wallet.publicAddress ||
              dynamicWallet?.address === wallet.eoaSignerAddress,
          ),
      )
      ?.map(wallet => ({
        icon: wallet.isEmbedded ? (
          <Logo width="$4.5" height="$4.5" />
        ) : (
          <XStack />
        ),
        value: wallet.isEmbedded
          ? wallet.publicAddress
          : wallet.eoaSignerAddress || '',
      })) || [];

  const handleCopyToClipboard = async (address: string) => {
    await setStringAsync(address);
  };

  const walletAddresses = [
    {
      title: 'EVM',
      value: evmEmbeddedWallet?.publicAddress || '',
      chains: (
        <XStack alignItems="center">
          <EthereumIcon r={-20} width="$5.5" height="$5.5" mt="$1" />
          <TokenArbitrumOneIcon r={-12} width="$4.5" height="$4.5" />
          <TokenBaseIcon r={-6} width="$4.5" height="$4.5" />
          <TokenBNBSmartChainIcon width="$4.5" height="$4.5" />
        </XStack>
      ),
      walletList: evmWalletsList,
      icon: <TokenEthereumIcon width="$4.5" height="$4.5" />,
    },
    {
      title: 'Solana',
      value: solanaEmbeddedWallet?.publicAddress || '',
      chains: <TokenSolanaIcon width="$4.5" height="$4.5" />,
      walletList: solanaWalletsList,
      icon: <TokenSolanaIcon width="$4.5" height="$4.5" />,
    },
  ];

  const handleActiveWallets = async (value: string) => {
    const wallet = wallets?.find(
      wallet =>
        wallet.publicAddress === value || wallet.eoaSignerAddress === value,
    );
    if (wallet && !wallet.isActive) {
      await activateWallet(wallet.publicAddress);
    }

    if (wallet?.chainType === ChainSymbol.EVM) {
      setSelectedActiveEvmWallet({
        value,
        icon: wallet?.isEmbedded ? (
          <Logo width="$4.5" height="$4.5" />
        ) : (
          <XStack />
        ),
      });
    } else if (wallet?.chainType === ChainSymbol.Solana) {
      setSelectedActiveSolanaWallet({
        value,
        icon: wallet?.isEmbedded ? (
          <Logo width="$4.5" height="$4.5" />
        ) : (
          <XStack />
        ),
      });
    }

    queryClient.invalidateQueries({ queryKey: QUERY_KEY.GET_WALLETS });
  };

  return (
    <MainLayout
      contentContainerStyle={{
        paddingBottom: 24,
        backgroundColor: '$green60',
      }}>
      <YStack flex={1} w="$full" px="$6" gap="$6">
        <YStack
          p="$4"
          br="$4"
          bw="$px"
          borderColor="$borderPrimary"
          bg="$green60"
          gap="$4">
          <XStack position="absolute" top="$0" right="$0">
            <LogoBackground />
          </XStack>
          <XStack alignItems="center" gap="$4">
            <XStack
              backgroundColor="$green70"
              borderRadius="$3"
              width="$12"
              height="$12"
              alignItems="center"
              justifyContent="center">
              <Logo width="$8" height="$8" color="$white10" />
            </XStack>

            <YStack flex={1}>
              <Text weight="medium">Passkey smart account</Text>
              <Text size="small" opacity={0.8}>
                Enjoy effortless cross-chain swaps
              </Text>
            </YStack>
          </XStack>

          <Separator borderColor="$green70" />

          <YStack gap="$2">
            {walletAddresses.map(({ title, value, chains }) => (
              <XStack justifyContent="space-between" key={title}>
                <XStack alignItems="center" gap="$3">
                  <Text
                    weight="medium"
                    minWidth={50}
                    size="small"
                    flexShrink={0}>
                    {title}
                  </Text>

                  <XStack
                    gap="$3"
                    opacity={0.5}
                    alignItems="center"
                    pressStyle={{
                      backgroundColor: '$green70',
                    }}
                    onPress={() => handleCopyToClipboard(value)}>
                    <Text size="small">{truncateCode(value)}</Text>
                    <Copy size={16} />
                  </XStack>
                </XStack>

                <XStack alignItems="center">{chains}</XStack>
              </XStack>
            ))}
          </YStack>
        </YStack>

        <YStack gap="$4">
          <YStack gap="$2">
            <Text weight="medium">Active wallets</Text>
            <Text opacity={0.8} size="small">
              Set your active wallets for EVM and Solana swaps. Only assets from
              active wallets will be shown in your portfolio balance.
            </Text>
          </YStack>

          <YStack gap="$2">
            <XStack justifyContent="space-between">
              <XStack gap="$2" alignItems="center">
                <TokenEthereumIcon width="$6" height="$6" />
                <Text weight="medium">EVM</Text>
              </XStack>
            </XStack>

            <WalletsSelect
              options={evmWalletsList}
              defaultValue={selectedActiveEvmWallet}
              onSelect={handleActiveWallets}
            />
          </YStack>

          <YStack gap="$2">
            <XStack justifyContent="space-between">
              <XStack gap="$2" alignItems="center">
                <TokenSolanaIcon width="$6" height="$6" />
                <Text weight="medium">Solana</Text>
              </XStack>
            </XStack>

            <WalletsSelect
              options={solanaWalletsList}
              defaultValue={selectedActiveSolanaWallet}
              onSelect={handleActiveWallets}
            />
          </YStack>
        </YStack>
      </YStack>
    </MainLayout>
  );
};
