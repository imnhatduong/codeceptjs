import { Separator, XStack, YStack } from 'tamagui';
import { setStringAsync } from 'expo-clipboard';

// Constants
import { ChainSymbol } from '@/constants';

// Components
import { WalletsSelect, Text } from '@/components';
import { MainLayout } from '@/layouts';

// Icons
import {
  EthereumIcon,
  Logo,
  TokenArbitrumOneIcon,
  TokenBNBSmartChainIcon,
  TokenBaseIcon,
  TokenEthereumIcon,
  TokenSolanaIcon,
} from '@/icons';
import { Copy, Unlink } from '@tamagui/lucide-icons';

// Apis
import { useActivateWallet, useGetWallets } from '@/apis';

// Utils
import { formatAccountWallets, truncateCode } from '@/utils';
import { useDynamic } from '@/services';
import { useMemo } from 'react';

export const WalletsScreen = () => {
  const { data: wallets } = useGetWallets();
  const { mutateAsync: activateWallet } = useActivateWallet();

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

  const defaultEvmActiveWallets = {
    value: evmActiveWalletAddress || '',
    icon: activeWallets?.isEvmEmbedded ? (
      <Logo width="$4.5" height="$4.5" />
    ) : (
      <XStack />
    ),
  };

  const defaultSolanaActiveWallets = {
    value: solanaActiveWalletAddress || '',
    icon: activeWallets?.isSolanaEmbedded ? (
      <Logo width="$4.5" height="$4.5" />
    ) : (
      <XStack />
    ),
  };

  const evmWalletsList =
    wallets
      ?.filter(wallet => wallet.chainType === ChainSymbol.EVM)
      ?.map(wallet => ({
        icon: !wallet.isEmbedded ? (
          <Logo width="$4.5" height="$4.5" />
        ) : (
          <XStack />
        ),
        value: wallet.publicAddress,
      })) || [];

  const solanaWalletsList =
    wallets
      ?.filter(wallet => wallet.chainType === ChainSymbol.Solana)
      ?.map(wallet => ({
        icon: <Logo width="$4.5" height="$4.5" />,
        value: wallet.publicAddress,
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
          <EthereumIcon r={-20} width="$5" height="$5" mt="$1" />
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

  const handleActiveWallets = (value: string) => {
    const wallet = wallets?.find(
      wallet =>
        wallet.publicAddress === value || wallet.eoaSignerAddress === value,
    );

    if (wallet && !wallet.isActive) activateWallet(wallet.publicAddress);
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
                <Logo />
                <Text weight="medium">EVM</Text>
              </XStack>
            </XStack>

            <WalletsSelect
              options={evmWalletsList}
              defaultValue={defaultEvmActiveWallets}
              onSelect={handleActiveWallets}
            />
          </YStack>

          <YStack gap="$2">
            <XStack justifyContent="space-between">
              <XStack gap="$2" alignItems="center">
                <Logo />
                <Text weight="medium">Solona</Text>
              </XStack>
            </XStack>

            <WalletsSelect
              options={solanaWalletsList}
              defaultValue={defaultSolanaActiveWallets}
              onSelect={handleActiveWallets}
            />
          </YStack>
        </YStack>
      </YStack>
    </MainLayout>
  );
};
